---
title: 관계의 폐포와 불 대수
title_en: Closures of Relations and Boolean Algebras
summary: 관계를 이어 붙이고 넓혀 추이 폐포와 동치관계를 만들고, 규칙으로 만든 집합 위의 구조적 귀납법을 익힌 뒤, 불 대수의 공리와 유한 불 대수의 구조, 불 함수의 표준형, 식과 회로의 간소화를 증명과 함께 다룬다.
level: undergrad
order: 126
track: 기초
requires: [language-of-math, number-theory-intro, analysis-intro, abstract-algebra, set-theory-size-order-choice, combinatorics-and-graphs, mathematical-logic-intro]
status: complete
planned_units: []
---

표에 바로 가는 배편만 적혀 있습니다. 갈아타서 갈 수 있는 곳은 어디까지일까요? 전등 하나에 스위치가 셋 달려 있고, 어떤 때 켜져야 하는지가 정해져 있습니다. 그대로 움직이는 회로를 만들 수 있을까요? 만들 수 있다면 부품을 얼마나 줄일 수 있을까요? 두 이야기는 달라 보이지만 재료가 같습니다. 있다와 없다, 켜짐과 꺼짐처럼 값이 둘뿐인 것을 정확하게 계산하는 일입니다.

이 강의는 세 가지를 다룹니다. 첫째는 관계의 폐포입니다. 집합 위의 관계를 이어 붙이고, 그것을 포함하는 가장 작은 추이적 관계와 가장 작은 동치관계를 구합니다. 유한집합에서는 $0$과 $1$로 채운 표를 정해진 횟수만큼 고쳐 답을 얻습니다.

둘째는 구조적 귀납법입니다. 괄호를 친 식처럼 몇 가지 규칙으로 만들어 낸 대상에 대해 무언가를 증명할 때는, 수에 관한 귀납법 대신 만든 규칙을 따라 증명하는 편이 자연스럽습니다. 이 방법이 왜 옳은지, 그리고 그런 대상 위에서 함수를 규칙을 따라 정해도 되는 까닭이 무엇인지를 밝힙니다.

셋째는 불 대수입니다. 집합의 합집합, 교집합, 여집합과 명제의 "또는", "그리고", "아니다"는 같은 법칙을 따릅니다. 그 법칙 가운데 몇 개를 공리로 삼아 나머지를 끌어내고, 유한한 불 대수는 어떻게 생겼는지를 정합니다. 값이 $0$과 $1$인 불 함수는 모두 식으로 적을 수 있고, 정해진 꼴로 적으면 한 가지로 적힙니다. 이것이 표준형입니다. 같은 함수를 더 짧은 식과 더 작은 회로로 적는 방법과, 더 줄일 수 없다는 것을 확인하는 방법도 다룹니다.

**약속.** 합성 $S \circ R$은 함수의 합성처럼 오른쪽의 $R$을 먼저 합니다. 관계 $R$의 추이 폐포는 $\operatorname{tc}(R)$, 반사 폐포는 $\operatorname{rc}(R)$, 대칭 폐포는 $\operatorname{sy}(R)$, $R$이 생성하는 동치관계는 ${\sim_R}$로 씁니다. 여기의 폐포는 위상공간의 폐포가 아닙니다. 불 대수는 순서가 아니라 연산의 공리로 정하고, $0 = 1$인 경우도 허락합니다.

**쓰는 것.** 집합, 함수, 관계와 동치관계, 귀납법은 수학의 언어의 것이고, 정렬 원리와 나누어떨어짐은 정수론 입문까지의 것입니다. 그 밖의 강의에서 빌린 말은 항목의 첫머리에서 뜻을 다시 적으므로, 이 두 강의를 배웠으면 읽을 수 있습니다. 선택 공리를 쓰지 않고, 증명 없이 받아들이는 사실을 새로 두지 않습니다.

**다루지 않는 것.** 알고리즘의 실행 시간은 연산의 횟수를 세는 데까지만 봅니다. 무한 불 대수의 표현 정리, 순서 회로와 기억 소자, 전자 부품의 성질은 다루지 않습니다.

**출처.** Alan Doerr와 Kenneth Levasseur의 공개 교재 Applied Discrete Structures를 바탕으로 하고, Open Logic Project의 글과 Lean의 mathlib에 있는 형식 증명을 함께 견주었습니다. 괄호 문자열은 Jeff Erickson의 Algorithms와 David Guichard의 An Introduction to Combinatorics and Graph Theory, 불 함수와 표준형은 Boaz Barak의 Introduction to Theoretical Computer Science, 식의 간소화는 Aleksei Udovenko의 글 DenseQMC도 보았습니다. 출처와 다르게 한 곳은 항목마다 출처 메모에 적습니다.
