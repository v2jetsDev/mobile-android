import 'react-native'
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import AppVerificationField from '../AppVerificationField'

// let update: RenderAPI['update']

it('Renders snapshot as expected', () => {
    const verifiedCallBack = jest.fn()
    const tree = render(
        <AppVerificationField
            CELL_COUNT={4}
            verifiedCallBack={verifiedCallBack}
            showButton={false}
        />
    ).toJSON()
    expect(tree).toMatchSnapshot()
})

describe('check visibility', () => {
    const verifiedCallBack = jest.fn()

    it('Confirmation button visible', () => {
        const { getByText } = render(
            <AppVerificationField
                CELL_COUNT={4}
                verifiedCallBack={verifiedCallBack}
                showButton={true}
            />
        )

        const verifyButton = getByText('VERIFY')
        expect(verifyButton).toBeDefined()
    })

    it('Confirmation button Invisible', () => {
        const { queryByText } = render(
            <AppVerificationField
                CELL_COUNT={4}
                verifiedCallBack={verifiedCallBack}
                showButton={false}
            />
        )

        const verifyButton = queryByText('VERIFY')
        expect(verifyButton).toBeNull()
    })
})

it('Check verification field draw correct no of user input fields', () => {
    const verifiedCallBack = jest.fn()
    const { getByTestId } = render(
        <AppVerificationField
            CELL_COUNT={3}
            verifiedCallBack={verifiedCallBack}
            showButton={false}
        />
    )
    expect(getByTestId('code-field').props.maxLength).toBe(3)
})

it('check text boxes for verification code', () => {
    const input = '14369'
    const verifiedCallBack = jest.fn()

    const element = render(
        <AppVerificationField
            CELL_COUNT={5}
            verifiedCallBack={verifiedCallBack}
            showButton={false}
        />
    )

    const getByTestId = element.getByTestId

    const innerElement = getByTestId('code-field')
    // innerElement.props.value = '14396'

    fireEvent.changeText(innerElement, input)

    expect(verifiedCallBack).toBeCalledTimes(1)

    expect(verifiedCallBack).toBeCalledWith(input)
})
