---
title: 모형과 도구
summary: 슈뢰딩거 방정식과 확률흐름과 대칭을 정하고, 복소수값 𝐋² 공간과 푸리에 변환과 소볼레프 공간, 유니터리 군을 준비한다.
concepts: [schrodinger-equation-and-probability-current, symmetries-of-the-schrodinger-equation, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, sobolev-spaces-on-rn-by-fourier, ladyzhenskaya-and-sobolev-inequalities, unitary-groups-and-their-generators]
---

방정식을 풀기 전에 무엇을 풀 것인지와 무엇으로 풀 것인지를 정합니다. 앞의 두 항목은 방정식에 관한 것이고 뒤의 여섯 항목은 도구입니다. 도구는 이 강의에만 쓰이는 것이 아니어서 조금 넓게 적혀 있습니다. 처음 읽을 때는 정의와 진술만 보고 넘어갔다가, 뒤에서 쓰일 때 돌아와도 됩니다.

[[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]에서 방정식과 해의 뜻을 정하고 물리 상수를 없앱니다. 확률밀도 $|u|^2$이 줄거나 늘면 그만큼 확률흐름이 드나든다는 등식이 이 방정식의 첫 성질입니다. 정상상태, 곧 확률이 움직이지 않는 해와 두 정상상태를 더해 움직임을 만드는 법도 여기서 봅니다.

[[symmetries-of-the-schrodinger-equation|슈뢰딩거 방정식의 대칭]]은 해 하나에서 다른 해를 얻는 방법을 모읍니다. 움직이는 좌표계와 가속하는 좌표계로 옮기는 공식은 다음 단원에서 파동묶음을 움직이고 고른 힘의 문제를 푸는 데 바로 쓰입니다.

그다음은 공간입니다. 확률의 보존이 $\int|u|^2$의 말이므로 해가 사는 곳은 제곱적분가능한 것들의 공간입니다. [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]은 실수값으로 만들어 둔 공간을 복소수로 옮기고, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]는 $\lVert x \rVert^2$이나 $1/\lVert x \rVert$처럼 유계가 아닌 함수를 이 공간의 원소에 곱한다는 말의 뜻을 정합니다. 퍼텐셜을 곱하는 일과, 푸리에 변환한 쪽에서 미분이 바뀐 곱셈이 모두 이것입니다.

[[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]은 푸리에 변환을 이 공간 전체의 유니터리 사상으로 늘이고, [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간 𝐇^s(ℝⁿ)]]은 얼마나 매끄러운지를 변환이 얼마나 빨리 작아지는지로 잽니다. [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]은 함수의 높은 거듭제곱의 적분을 미분의 크기로 누릅니다. 이 단원과 다음 단원에서는 쓰지 않고, 퍼텐셜이 발산하거나 방정식이 비선형일 때 필요합니다.

마지막으로 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]가 이 도구들을 시간의 흐름과 묶습니다. 방정식 $iu' = Au$에서 $A$가 유계가 아니면 모든 처음값에서 글자 그대로 미분할 수는 없습니다. 그 대신 시험 벡터와의 내적으로 적은 약한 방정식을 쓰면 해가 하나뿐이고 뒤아멜 공식이 성립합니다. 앞으로 방정식을 풀었다고 말할 때에는 대개 이 뜻입니다.

이 단원에서는 유니터리 군이 주어지면 생성작용소가 어떤 성질을 갖는지만 보았습니다. 거꾸로 퍼텐셜을 주었을 때 그것에 맞는 군이 있는지는 쉽지 않은 물음이고, 아직 답하지 않았습니다.
