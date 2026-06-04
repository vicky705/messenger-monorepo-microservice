import { BaseSchema } from "@app/database";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

@Schema({
    timestamps: true,
})
export class Password extends BaseSchema {
    @Prop({ required: true })
    userId: string;

    @Prop({ required: true })
    passwordHash: string;
}

export const PasswordSchema = SchemaFactory.createForClass(Password);
export type PasswordDocument = HydratedDocument<Password>;