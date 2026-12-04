module WardenJsonParams
  def params
    @params ||= begin
      ad_params = env['action_dispatch.request.parameters']
      ad_params.present? ? ActiveSupport::HashWithIndifferentAccess.new(ad_params) : request.params
    end
  end
end

Warden::Strategies::Base.prepend WardenJsonParams
