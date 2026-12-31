---
title: 암호론 입문
title_en: Introduction to Cryptography
summary: 암호와 인증과 서명이 안전하다는 말을 정의하고, 한 도구의 안전성에서 다른 도구의 안전성을 구체적인 수로 끌어낸다. 계산을 가정하지 않는 완전 비밀성과 비밀 나누기에서 시작해 의사난수, 대칭 암호, 일방향 함수, 해시함수, 공개 열쇠 암호, 서명, 확약, 영지식에 이른다. 어떤 문제가 어렵다는 것은 증명 없이 말하지 않는다.
level: undergrad
order: 96
track: 기초
requires: [elliptic-curves-intro, analytic-number-theory-intro, language-of-math, number-theory-intro, number-theory-2, abstract-algebra, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, group-actions-and-sylow, polynomials-fields-and-galois, combinatorics-and-graphs, ramsey-and-probabilistic-method, discrete-probability, coding-theory, information-theory-intro, computational-complexity-intro, primality-and-factoring]
status: in-progress
planned_units:
  - 의사난수 함수와 순열
  - 여러 번 쓰는 대칭 암호와 인증
  - 일방향 함수와 해시함수
  - 공개 열쇠 암호
  - 서명, 확약, 영지식
---

암호론은 남이 엿듣거나 고칠 수 있는 길로 말을 주고받는 방법을 다룹니다. 이 강의는 그 수학을 다룹니다. 먼저 "안전하다"는 말을 정의합니다. 공격자가 무엇을 볼 수 있고 무엇을 물을 수 있는지, 얼마나 큰 계산을 할 수 있는지, 무엇을 해내면 이긴 것인지를 정하고, 이길 확률의 한계를 수로 적습니다. 그다음 한 도구가 안전하면 그것으로 만든 다른 도구도 안전하다는 것을 증명합니다.

강의의 앞부분은 계산을 가정하지 않습니다. 열쇠가 원문만큼 길면 암호문이 원문에 관해 아무것도 말해 주지 않게 할 수 있고, 열쇠가 그보다 짧으면 그렇게 할 수 없습니다. 비밀 하나를 여러 사람에게 나누어 맡기는 방법, 짧은 열쇠로 한 번의 인증을 하는 방법, 고르지 않은 난수를 고르게 만드는 방법도 확률만으로 증명합니다.

짧은 열쇠로 긴 글을 보내려면 공격자의 계산에 한계를 두어야 합니다. 이 강의의 공격자는 크기가 정해진 불 회로입니다. 의사난수 생성기와 의사난수 함수를 정의하고, 하나로 다른 하나를 만들고, 그것으로 여러 번 쓸 수 있는 암호와 인증을 만듭니다. 이어서 일방향 함수와 해시함수, 두 사람이 비밀을 미리 나누지 않아도 되는 공개 열쇠 암호, 전자 서명, 그리고 비밀을 드러내지 않고 그것을 안다고 믿게 하는 영지식 증명을 봅니다.

정리는 모두 "이 도구가 이만한 공격자에게 안전하면 저 도구는 이만한 공격자에게 안전하다"는 꼴이고, 두 "이만한"을 수로 적습니다. 어떤 구체적인 함수가 의사난수 함수라거나 소인수분해나 이산로그가 어렵다고 주장하지 않습니다. 그런 것은 지금 증명되어 있지 않고, 이 강의의 정리는 그것을 가정으로 받는 조건문입니다. 회로로 된 공격자는 입력의 길이마다 따로 준비한 정보를 쓸 수 있습니다. 확률적 튜링 기계로 된 공격자는 정의하지 않습니다.

이산 확률, 군과 유한체와 다항식, 그래프의 동형, 엔트로피의 정의, 불 회로를 배웠다고 가정합니다. 내용은 Trevisan 의 강의록 *Cryptography*(출처 항목 `trevisan-cryptography-lecture-notes`)를 중심으로 하고, Barak 의 강의록과 몇 편의 논문을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 임의의 일방향 함수로 의사난수 생성기를 만드는 정리, 무작위 신탁 모형과 그것을 쓰는 서명, 세 가지 색칠의 영지식 증명, 블록을 사슬로 잇는 인증, 이산로그에 대한 폴러드 로 방법의 걸음 수, 일반군 모형의 하한, IP = PSPACE, 그리고 AES 나 SHA 같은 실제 표준의 속 구조입니다. 격자를 쓰는 암호는 다른 강의에 있습니다.
