---
title: 약한 해
summary: 약한 꼴로 적은 타원형 방정식의 해가 정확히 하나씩 있다는 것을 증명하고, 그 해가 에너지를 최소로 하는 원소이며 보통의 해와 어떻게 이어지는지, 어떻게 어림하고 비교하는지를 다룬다.
concepts: [weak-solution-of-the-dirichlet-problem, inhomogeneous-boundary-values-in-h1, dirichlet-principle-with-existence, classical-and-weak-solutions, transmission-conditions, galerkin-method-and-cea-lemma, linear-finite-elements-on-an-interval, weak-maximum-principle-for-weak-solutions]
---

이제 방정식을 풉니다. [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]는 방정식에 시험함수를 곱해 미분을 하나 넘긴 식을 방정식의 뜻으로 삼습니다. 계수는 유계이고 상자마다 적분가능하면 되고 연속일 필요는 없습니다. 유계 영역에서는 랙스–밀그램 정리와 앞 단원의 푸앵카레–프리드릭스 부등식에 의해, 경계에서 $0$인 약한 해가 오른쪽마다 정확히 하나 있습니다. 영역의 경계가 아무리 거칠어도 그렇습니다. [[inhomogeneous-boundary-values-in-h1|0 이 아닌 경계값]]은 경계값을 $\mathbf{H}^1(\Omega)$의 원소로 주고, 차이가 경계에서 $0$인 해를 찾습니다. 경계의 점에서 값을 읽지 않고도 경계값 문제를 말할 수 있습니다.

강의 소개에서 던진 질문의 답이 그다음에 나옵니다. [[dirichlet-principle-with-existence|최솟값이 있는 디리클레 원리]]는 계수가 대칭일 때 에너지의 최솟값이 늘 있고 그것을 주는 원소가 약한 해라는 것을 증명합니다. 두 번 미분가능한 함수들 사이에서만 찾으면 같은 하한에 닿지 못할 수 있다는 예도 있습니다.

그러면 약한 해는 보통의 해와 어떤 사이일까요? [[classical-and-weak-solutions|고전적 해와 약한 해]]는 두 방향을 나누어 봅니다. 경계까지 연속이고 경계에서 $0$인 보통의 해는, 계수가 매끄럽고 오른쪽이 제곱적분가능하면 약한 해입니다. 거꾸로 약한 해가 두 번 연속미분가능한 함수로 주어지고 오른쪽이 연속이면 방정식이 점마다 성립합니다. 약한 해가 언제 그런 함수로 주어지는지는 한 변수에서만 여기서 답하고, 여러 변수에서는 다음 단원의 주제입니다. [[transmission-conditions|두 물질이 맞닿은 면의 조건]]은 계수가 뛰는 경우입니다. 이때 해는 맞닿은 면에서 꺾일 수 있는데, 어떻게 꺾이는지를 약한 꼴의 식 하나가 이미 정하고 있습니다.

다음 두 항목은 해를 계산하는 이야기입니다. [[galerkin-method-and-cea-lemma|갤러킨 방법과 세아의 보조정리]]는 무한차원의 문제를 작은 부분공간으로 줄여도 오차가 그 부분공간에서 할 수 있는 최선의 상수배 이하라는 것을 말합니다. [[linear-finite-elements-on-an-interval|구간의 일차 유한요소]]는 그것을 꺾은선 함수의 공간에 쓴 첫 예입니다. 연립방정식을 눈으로 볼 수 있고 오차의 상수까지 나옵니다.

마지막 항목 [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]]는 해의 크기를 비교합니다. 오른쪽이 커지면 해도 작아지지 않고, 영차항과 오른쪽이 없으면 해는 경계값의 범위를 벗어나지 않습니다. 원소에는 점마다의 값이 없으므로 "작다"는 말도 양의 부분으로 새로 읽어야 하고, 그래서 앞 단원에서 준비한 양의 부분이 증명을 이끕니다.
