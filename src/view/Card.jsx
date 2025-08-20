import React from 'react';
import styled from 'styled-components';

const CardContainer = styled.div`
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
    padding: 25px;
    width: 100%;
    max-width: 300px;
    text-align: center;
    transition: all 0.3s ease;
    margin-bottom: 30px;
    border: 1px solid rgba(0, 131, 143, 0.1);
    
    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 12px 20px rgba(0, 0, 0, 0.15);
    }
`;

const Img = styled.img`
    width: 100%;
    border-radius: 8px;
    height: 200px;
    object-fit: cover;
    margin-bottom: 15px;
    border: 1px solid #e0f7fa;
`;

const Titulo = styled.h2`
    margin: 15px 0;
    color: #00838f;
    font-size: 1.4rem;
`;

const Texto = styled.p`
    font-size: 14px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 15px;
`;

const Preco = styled.div`
    color: #00838f;
    font-size: 1.5rem;
    font-weight: bold;
    margin-top: 10px;
`;

export default function Card({ title, description, image, price }) {
    return (
        <CardContainer>
            <Img src={image} alt={title} />
            <Titulo>{title}</Titulo>
            <Texto>{description}</Texto>
            <Preco>R$ {price}</Preco>
        </CardContainer>
    );
}