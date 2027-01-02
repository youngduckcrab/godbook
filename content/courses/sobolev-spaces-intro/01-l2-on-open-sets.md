---
title: 열린집합의 𝐋² 공간
summary: 열린집합마다 제곱적분의 힐베르트 공간을 만든다. 콤팩트 집합 밖에서 0 인 연속함수의 공간을 완비화하고, 그 원소를 제한하고 늘리고 곱하고 옮기는 방법을 정한다. 원소를 매끄러운 함수로 어림하는 방법과 원소의 부호를 말하는 방법까지 마련한다.
concepts: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, change-of-variables-in-l2, attained-limits-in-closed-convex-sets, mollification-in-l2, lipschitz-functions-of-l2-elements]
---

미분방정식의 해를 힐베르트 공간에서 찾으려면 먼저 그 공간이 있어야 합니다. 이 단원에서는 $\mathbb{R}^n$의 열린집합 $\Omega$마다 제곱의 적분으로 크기를 재는 완비인 공간 $\mathbf{L}^2(\Omega)$를 만듭니다. 열린집합은 유계가 아니어도 되고 연결이 아니어도 됩니다. 출발점은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]입니다. 리만 적분만으로 내적과 비슷한 것을 정하고, 콤팩트 집합 밖에서 $0$인 연속함수로 이런 함수를 모두 어림할 수 있다는 것을 봅니다.

이 함수들의 공간은 완비가 아닙니다. 그래서 완비화하여 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]을 얻습니다. 이 공간의 원소는 함수가 아니라 완비화의 벡터입니다. 함수는 원소를 하나씩 주지만, 어떤 함수도 주지 않는 원소도 있습니다. 그래서 원소의 한 점에서의 값을 말하지 않고, 함수에 하던 일을 원소에 하려면 그때마다 연속성과 조밀성으로 넘깁니다.

그 일들을 차례로 합니다. [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]에서는 작은 열린집합으로 줄이고 큰 열린집합으로 늘리는 방법과, 작은 조각들에서 같은 원소는 전체에서도 같다는 국소성을 다룹니다. [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]는 자리마다 재료가 다른 문제의 계수를 맡습니다. [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]은 좌표를 바꿀 때 원소와 내적이 어떻게 옮겨 가는지를 말합니다.

다음 항목은 모든 힐베르트 공간에 통하는 도구입니다. 어림으로만 얻은 등식을 정확한 등식으로 바꾸어야 할 때, 유계인 열에서 부분열을 고르는 대신 [[attained-limits-in-closed-convex-sets|닫힌 볼록집합에서 극한을 얻기]]를 씁니다. 볼록집합에서 노름이 가장 작은 점은 하나뿐이므로 아무것도 고르지 않아도 됩니다.

끝의 두 항목은 원소를 함수처럼 다루게 해 줍니다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]에서는 작은 공에서의 평균으로 원소를 매끄러운 함수로 바꾸고, 공을 줄이면 원래의 원소로 돌아간다는 것을 봅니다. 여기서 시험함수와의 내적이 모두 $0$인 원소는 $0$이라는 판정이 나옵니다. [[lipschitz-functions-of-l2-elements|립시츠 함수와의 합성과 부호]]에서는 원소의 양의 부분과 절댓값을 정하고, 점에서의 값 없이 원소가 $0$ 이상이라는 말의 뜻을 정합니다.
