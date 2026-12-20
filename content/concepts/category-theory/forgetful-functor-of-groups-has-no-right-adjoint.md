---
title: 군의 망각 함자는 오른쪽 수반 함자를 갖지 않는다
title_en: The Forgetful Functor on Groups Has No Right Adjoint
aliases: [망각 함자는 시작 대상을 지키지 않는다, 자명군과 공집합, forgetful functor Grp → Set, no right adjoint to the forgetful functor]
kind: theorem
field: category-theory
msc: ["18A40", "20A99"]
level: undergrad
summary: 원소가 하나인 군은 군의 범주 Grp_𝔘 의 시작 대상이지만, 그 바탕 집합은 집합의 범주의 시작 대상(공집합뿐)이 아니다. 왼쪽 수반 함자는 시작 대상을 시작 대상으로 보내므로, 망각 함자 Grp_𝔘 → Set_𝔘 는 어떤 함자의 왼쪽 수반 함자도 아니다. 곧 오른쪽 수반 함자를 갖지 않는다. 모노이드와 아벨군의 망각 함자도 같다. 𝔘 = ∅ 이면 이 논법은 쓸 수 없지만 Grp_∅ 이 빈 범주라서 결론은 같다.
requires: [set, subset, function, group, group-homomorphism, monoid, number-of-functions, category, categories-of-structures, functor, examples-of-functors, initial-and-terminal-objects, adjunction, adjoints-preserve-limits, discrete-forgetful-indiscrete]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 2.1절 Definition and examples, Example 2.1.3(d), p.45 (bct.txt:2180–2182), Definition 2.1.7, p.48 (bct.txt:2301–2305), 연습문제 2.1.15, p.50 (bct.txt:2362–2367). 5.3절 Interactions between functors and limits 의 도입, p.136 (bct.txt:6227–6234), Example 5.3.2, p.137 (bct.txt:6282–6283), Example 5.3.3, p.137 (bct.txt:6293–6296). 6.3절 Interactions between adjoint functors and limits, Example 6.3.2, p.158 (bct.txt:7276–7278), 연습문제 6.3.21(a), p.167 (bct.txt:7694–7695)
    checked: original
    note: "연습문제 6.3.21(a)는 'Prove that the forgetful functor U : Grp → Set has no right adjoint' 를 문제로 낸다. 이 항목의 (2)가 그 진술이다. 논법의 재료는 출처의 여러 곳에 있다. Definition 2.1.7 뒤 문단은 'the empty set is initial in Set, the trivial group is initial in Grp' 라 적고, 연습문제 2.1.15 는 왼쪽 수반 함자가 시작 대상을 지킨다는 것을 보이라 한다. 5.3절 도입은 'the underlying set of the initial object of Grp (which has one element) is not the initial object of Set (which has no elements)' 라 적고, Example 5.3.3 은 이것을 'the forgetful functor Grp → Set does not preserve initial objects' 로 다시 적는다. Example 6.3.2 는 대수의 범주에서 Set 으로 가는 망각 함자가 왼쪽 수반 함자는 갖지만 'hardly ever right adjoints' 라고 적고, Example 2.1.3(d)는 포함 함자 Grp → Mon 에 오른쪽 수반이 있다는 것을 두고 'This example is unusual in that forgetful functors do not usually have right adjoints' 라 적는다. Example 5.3.2 는 망각 함자 Top → Set 이 극한과 쌍대극한을 모두 지키고 그것이 양쪽 수반에서 나온다고 적는데, 반례 '위상공간의 망각 함자는 오른쪽 수반 함자를 갖는다'가 그 대비이다. 출처의 Grp 는 𝔘 를 정하지 않은 범주이고, (2)의 모노이드·아벨군판과 (3)의 𝔘 = ∅ 경우는 이 사이트가 진술했다."
status: reviewed
added: 2026-12-20
updated: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
범주와 사상 집합은 [[category|범주]], $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]], 함자는 [[functor|함자]], 망각 함자는 [[examples-of-functors|함자의 예]]의 (2), 시작 대상과 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]], 오른쪽 수반 함자는 [[adjunction|수반 함자]]의 것이다.

$\mathfrak{U}$가 집합이고, $\mathscr{A}$가 $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$ 가운데 하나이며, $U : \mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$가 망각 함자라 하자. 다음이 성립한다.

1. (시작 대상을 지키지 않는다) $\mathfrak{U} \ne \emptyset$이고 $u \in \mathfrak{U}$라 하자. $(\{u\}, \ast)$($u \ast u = u$)는 $\mathscr{A}$의 시작 대상이지만, $U(\{u\}, \ast) = \{u\}$는 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이 아니다.
2. (오른쪽 수반 함자가 없다) $\mathfrak{U} \ne \emptyset$이면 $U$는 오른쪽 수반 함자를 갖지 않는다.
3. ($\mathfrak{U} = \emptyset$) $\mathscr{A}$는 빈 범주이고 $\mathbf{Set}_{\emptyset}$은 빈 범주가 아니다. 함자 $\mathbf{Set}_{\emptyset} \to \mathscr{A}$가 없으므로 $U$는 오른쪽 수반 함자도 왼쪽 수반 함자도 갖지 않는다.

따라서 모든 집합 $\mathfrak{U}$에서 $U$는 오른쪽 수반 함자를 갖지 않는다.
:::

:::english
Let $\mathfrak{U}$ be a set, let $\mathscr{A}$ be one of $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, and let $U : \mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$ be the forgetful functor. (1) If $u \in \mathfrak{U}$, then $(\{u\}, \ast)$ with $u \ast u = u$ is an initial object of $\mathscr{A}$, but $U(\{u\}, \ast) = \{u\}$ is not an initial object of $\mathbf{Set}_{\mathfrak{U}}$. (2) If $\mathfrak{U} \ne \emptyset$, then $U$ has no right adjoint. (3) If $\mathfrak{U} = \emptyset$, then $\mathscr{A}$ is empty while $\mathbf{Set}_{\emptyset}$ is not, so there is no functor $\mathbf{Set}_{\emptyset} \to \mathscr{A}$ and $U$ has neither a right nor a left adjoint. Hence for every set $\mathfrak{U}$, $U$ has no right adjoint.
:::

## 직관

오른쪽 수반 함자 $G$가 있다는 것은 $U$가 $G$의 왼쪽 수반 함자라는 말이고, 왼쪽 수반 함자는 시작 대상을 시작 대상으로 보냅니다. 군의 범주에서는 원소가 하나인 군이 시작 대상입니다. 어느 군으로나 항등원을 보내는 준동형이 하나씩 있기 때문입니다. 집합의 범주에서는 공집합만 시작 대상입니다. 원소가 하나인 집합에서 공집합으로 가는 함수는 없으므로 $\{u\}$는 시작 대상이 아닙니다. 군은 항등원을 반드시 가지므로 "원소가 없는 군"이 없다는 것이 걸림돌입니다.

위상공간에서는 사정이 다릅니다. 공집합 위의 위상공간이 있어서 망각 함자가 시작 대상을 지키고, 실제로 밀착위상을 주는 함자가 오른쪽 수반 함자입니다([[discrete-forgetful-indiscrete|이산위상 ⊣ 망각 ⊣ 밀착위상]]의 (3)).

## 증명

:::idea
$\mathfrak{U} \ne \emptyset$이면 원소가 하나인 군을 써서 "$U$가 시작 대상을 지키지 않는다"를 보이고, 왼쪽 수반 함자가 시작 대상을 지킨다는 것과 맞세웁니다. $\mathfrak{U} = \emptyset$이면 함자가 하나도 없다는 것으로 끝냅니다.
:::

:::proof
**(1)** [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (6)에 의해 $(\{u\}, \ast)$는 $\mathscr{A}$의 대상이고, 원소가 하나이므로 $\mathscr{A}$의 시작 대상이다. 망각 함자의 정의에 의해 $U(\{u\}, \ast) = \{u\}$이다. 같은 항목의 (5)의 (i)에 의해 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상은 $\emptyset$뿐이고, $u \in \{u\}$이므로 $\{u\} \ne \emptyset$이다. 따라서 $\{u\}$는 시작 대상이 아니다.

**(2)** $U$가 오른쪽 수반 함자 $G : \mathbf{Set}_{\mathfrak{U}} \to \mathscr{A}$를 갖는다고 하자. 그러면 [[adjunction|수반 함자]]의 정의에 의해 $U \dashv G$, 곧 $U$와 $G$ 사이의 수반이 있다. $\mathfrak{U} \ne \emptyset$이므로 $u \in \mathfrak{U}$를 하나 잡을 수 있다. [[adjoints-preserve-limits|오른쪽 수반 함자는 극한을 지킨다]]의 (4)를 왼쪽 수반 함자 $U$와 시작 대상 $(\{u\}, \ast)$에 쓰면 $U(\{u\}, \ast)$는 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이다. 이것은 (1)과 어긋난다. 따라서 $U$는 오른쪽 수반 함자를 갖지 않는다.

**(3)** [[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Set}_{\emptyset}$의 대상은 $\emptyset$ 하나이고 $\mathbf{Mon}_{\emptyset}$, $\mathbf{Grp}_{\emptyset}$, $\mathbf{Ab}_{\emptyset}$은 빈 범주이다. 함자 $\mathbf{Set}_{\emptyset} \to \mathscr{A}$의 대상 함수는 원소가 하나인 집합에서 공집합으로의 함수여야 하는데, [[number-of-functions|함수의 개수]]의 (1)에 의해 그런 함수는 없다. 오른쪽 수반 함자와 왼쪽 수반 함자는 모두 $\mathbf{Set}_{\emptyset}$에서 $\mathscr{A}$로의 함자이므로 둘 다 없다.

마지막 문장은 (2)와 (3)을 합친 것이다.
:::

## 예시

:::example[원소가 하나인 군에서 군으로 가는 사상과 그 바탕 함수]
$\mathfrak{U} = \{0, 1\}$이라 하고(여기서 $0$과 $1$은 서로 다른 두 정수), $T = (\{0\}, \ast)$와 덧셈군 $\mathbb{Z}_2$처럼 연산을 준 $H = (\{0, 1\}, +)$($0 + 0 = 1 + 1 = 0$, $0 + 1 = 1 + 0 = 1$)를 생각합시다. $H$의 연산표는 $\mathbb{Z}_2$의 덧셈에서 $[0]$, $[1]$을 $0$, $1$로 바꾼 것이므로 $H$는 항등원이 $0$인 군이고 바탕 집합이 $\mathfrak{U}$이므로 $\mathbf{Grp}_{\mathfrak{U}}$의 대상입니다. 사상 $T \to H$는 [[group-homomorphism|군 준동형]]의 (1)에 의해 $0$을 항등원 $0$으로 보내야 하므로 하나뿐이고, 이것이 (1)의 "시작 대상"입니다. 반면 $\mathbf{Set}_{\mathfrak{U}}$에서 $U(T) = \{0\}$으로부터 $\{0, 1\}$로의 함수는 $0$의 값을 $0$이나 $1$로 고를 수 있어 둘이고, $\{0\}$에서 $\emptyset$으로의 함수는 [[number-of-functions|함수의 개수]]의 (1)에 의해 하나도 없습니다. 어느 쪽으로 보아도 $\{0\}$은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이 아닙니다.
:::

## 반례

:::counterexample[위상공간의 망각 함자는 오른쪽 수반 함자를 갖는다]
위의 논법은 "$\mathscr{A}$의 시작 대상의 바탕 집합이 공집합이 아니다"에 기댑니다. 위상공간의 범주 $\mathbf{Top}_{\mathfrak{U}}$에서는 그렇지 않습니다. [[discrete-forgetful-indiscrete|이산위상 ⊣ 망각 ⊣ 밀착위상]]의 (3)에 의해 망각 함자 $U : \mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$에는 밀착위상을 주는 오른쪽 수반 함자 $I$가 있어서 $U \dashv I$입니다. 같은 항목의 (5)에 의해 $(\emptyset, \{\emptyset\})$은 $\mathbf{Top}_{\mathfrak{U}}$의 시작 대상이고, 그 바탕 집합은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상인 공집합입니다. 대상이 바탕 집합 위의 구조라는 점은 같아도, 공집합 위에 구조를 줄 수 있느냐가 결과를 가릅니다.
:::

## 확인 질문

:::check[𝔘 = ∅ 이면 (2)의 증명은 어디에서 멈추는가?]
$u \in \mathfrak{U}$를 잡는 곳에서 멈춥니다. 원소가 하나인 군을 만들 재료가 없고, 실제로 $\mathbf{Grp}_{\emptyset}$은 빈 범주여서 시작 대상이 없습니다([[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (i)). 결론은 (3)이 따로 줍니다. 함자 $\mathbf{Set}_{\emptyset} \to \mathbf{Grp}_{\emptyset}$이 없기 때문입니다.
:::

:::check[U({u}, ∗) = {u} 는 Set_𝔘 에서 어떤 대상인가?]
끝 대상입니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 원소가 하나인 $\mathfrak{U}$의 부분집합은 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상입니다. $(\{u\}, \ast)$는 $\mathscr{A}$의 끝 대상이기도 하므로(같은 항목의 (6)), $U$는 이 끝 대상을 끝 대상으로 보냅니다. $U$가 지키지 못하는 것은 시작 대상입니다.
:::
