export interface BookingInformationRequestModel {
    clientId?: number;
    bookingStage?: string;
    id?: number;
    tripType?: string;
    legs?: any[];
    aircraftClasses?: { value: number; label: string | undefined }[]
    associateClients: number[] | undefined
}