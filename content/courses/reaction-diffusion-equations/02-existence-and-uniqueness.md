---
title: 존재와 유일성
summary: "반응확산 방정식의 해가 짧은 시간 동안 하나만 있다는 것에서 시작해, 해의 매끄러움과 추정, 폭발의 양자택일, 아랫해와 윗해의 비교 원리를 증명한다. 유계 영역과 상자의 경계조건을 다루고, 연립방정식에서 음이 아님과 순서와 모든 시간의 존재를 얻는 방법을 정리한다."
concepts:
  - mild-solutions-of-reaction-diffusion-equations
  - regularity-and-limits-of-reaction-diffusion-solutions
  - maximal-solutions-of-reaction-diffusion-equations
  - comparison-on-space-time-regions
  - reaction-diffusion-on-bounded-domains
  - reflection-method-for-reaction-diffusion
  - invariant-rectangles-for-reaction-diffusion-systems
  - comparison-for-reaction-diffusion-systems
  - global-existence-for-reaction-diffusion-systems
---

앞 단원에서는 해가 있으면 무엇을 말할 수 있는지를 보거나 식으로 적히는 해를 다루었습니다. 이 단원은 식이 없을 때에도 해가 있다는 것을 증명하고, 해를 모르는 채로 해에 대해 말하는 도구를 만듭니다. 강의의 나머지가 이 도구들을 씁니다. 증명이 길고 기술적인 항목이 섞여 있으므로, 처음 읽을 때는 진술과 직관과 예시를 먼저 보고 증명은 나중에 돌아와 읽어도 됩니다.

첫 세 항목은 전체 공간의 이야기입니다. [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]는 방정식을 열핵을 쓴 적분방정식으로 바꾸고 고정점으로 풉니다. 이렇게 얻은 해는 짧은 시간 동안만 있고, 미분할 수 있는지도 아직 모릅니다. [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]이 둘째 물음에 답합니다. 해의 크기만 알면 도함수의 크기를 알 수 있고, 그래서 해들의 극한은 다시 해입니다. [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]은 첫째 물음을 끝까지 밀고 갑니다. 해가 어느 시각에서 끝난다면 그것은 값이 한없이 커지기 때문입니다.

[[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]]는 이 강의에서 가장 자주 쓰는 도구입니다. 방정식을 부등식으로만 만족하는 함수는 해보다 훨씬 만들기 쉽고, 그런 함수로 해를 위와 아래에서 가둘 수 있습니다. 꺾인 함수를 허락하고 시각마다 모양이 바뀌는 영역을 허락하므로, 좁은 곳에만 있는 언덕이나 움직이는 벽 너머의 어림에도 쓸 수 있습니다.

다음 두 항목은 벽을 세웁니다. [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]는 벽의 온도가 $0$인 일반적인 유계 영역을 다룹니다. [[reflection-method-for-reaction-diffusion|반사법]]은 영역이 구간이나 상자일 때 벽마다 거울을 세워 전체 공간의 문제로 바꿉니다. 쓸 수 있는 영역은 좁지만 얻는 것은 많습니다. 단열된 벽을 다룰 수 있고, 도함수의 추정이 벽까지 통합니다. 영역이 상자가 아니면 앞의 것을, 상자이면서 벽까지의 추정이 필요하면 뒤의 것을 고르면 됩니다.

나머지 세 항목은 성분이 여럿일 때를 봅니다. [[invariant-rectangles-for-reaction-diffusion-systems|지켜지는 직사각형과 음이 아닌 해]]는 농도가 음수가 되지 않는다는 당연해 보이는 일을 증명하고, 값이 머무르는 상자를 찾는 법을 줍니다. [[comparison-for-reaction-diffusion-systems|연립방정식의 비교]]는 협력과 두 종의 경쟁에서는 두 해의 순서가 지켜지고, 그 밖에서는 깨질 수 있다는 것을 보입니다. [[global-existence-for-reaction-diffusion-systems|모든 시간의 존재를 얻는 네 가지 방법]]은 지금까지의 도구를 어떤 순서로 시험할지 정리합니다.

이 단원을 마치면 반응확산 방정식을 받았을 때 세 가지를 먼저 물을 수 있습니다. 해가 얼마 동안 있는가, 값이 어디에 머무르는가, 무엇과 견줄 수 있는가. 네 가지 방법이 모두 멈추는 방정식도 있습니다. 그때 해가 정말로 폭발하는지는 여기의 도구만으로는 알 수 없습니다.
