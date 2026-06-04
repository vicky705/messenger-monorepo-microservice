import { BaseSchema } from "@app/database";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { DeviceType } from "../enum/devices.enum";

@Schema({
    timestamps: true
})
export class Devices extends BaseSchema {
    @Prop({ type: String, required: true })
    userId: string;

    @Prop({ type: String, required: true })
    deviceId: string;

    @Prop({ required: true, type: String, enum: DeviceType, default: DeviceType.UNKNOWN })
    deviceType: DeviceType;

    @Prop({ required: false, type: String })
    deviceToken: string;
}

export const DevicesSchema = SchemaFactory.createForClass(Devices);
export type DevicesDocument = HydratedDocument<Devices>;