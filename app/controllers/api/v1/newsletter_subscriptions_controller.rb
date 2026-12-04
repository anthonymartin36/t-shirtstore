class Api::V1::NewsletterSubscriptionsController < ApplicationController
  def create
    NewsletterSubscription.find_or_create_by(email: params[:email]&.downcase&.strip)
    render json: { message: 'Subscribed.' }, status: :ok
  end
end
