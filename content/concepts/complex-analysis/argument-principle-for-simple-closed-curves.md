---
title: 단순 닫힌 곡선의 편각 원리와 루셰 정리
title_en: The Argument Principle and Rouché's Theorem for Simple Closed Curves
aliases: [조르당 곡선의 편각 원리, 단순 닫힌 곡선의 루셰 정리, 경계에서 단사인 정칙함수, argument principle for Jordan curves, Rouché's theorem for Jordan curves]
kind: theorem
field: complex-analysis
msc: ["30C15", "30E20"]
level: undergrad
summary: 정칙함수 f 가 단순 닫힌 곡선과 그 안쪽을 품는 열린집합에서 정해지고 곡선 위에서 0 이 아니면, 곡선을 반시계 방향으로 한 바퀴 돌 때 f 의 값이 0 둘레를 감는 횟수는 안쪽에 있는 영점을 중복도로 센 개수이다. 곡선 위에서 가까운 두 함수의 영점의 개수는 같고(루셰 정리), 곡선 위에서 단사인 정칙함수는 안쪽에서도 단사이며 안쪽을 상의 안쪽으로 옮긴다.
requires: [simple-closed-curve, jordan-curve-theorem, winding-number-of-a-simple-closed-curve, general-residue-theorem, winding-number, complex-derivative, zeros-of-holomorphic-functions, sum-over-a-finite-set, number-of-zeros-in-a-disk, zero-derivative-on-a-region, identity-theorem, compact-space, subset-of-finite-set, image-of-finite-set, jordan-curve-examples, compact-subsets-of-complex-plane, distance-to-a-set, continuous-on-compact-is-uniformly-continuous, path-in-the-complex-plane, dog-on-a-leash, holomorphic-derivatives-and-cauchy-estimates, complex-derivative-rules, residue-of-logarithmic-derivative, primitive-and-path-integral, homology-form-of-cauchy-theorem, properties-of-winding-number, open-mapping-theorem]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.1 소절 The argument principle, Theorem 5.4.1 과 그 뒤 (pp.136–138), Exercises 5.4.1, 5.4.2 (p.138); 5.4.2 소절 Rouché's theorem, Theorem 5.4.2, Corollary 5.4.3 과 그 뒤 (pp.139–140), Example 5.4.5 (p.141), Exercise 5.4.12 (p.142)"
    checked: original
    note: "(2)는 Theorem 5.4.1 의 정칙함수의 경우를 단순 닫힌 곡선에서 진술한 것이다. 출처는 0 과 호몰로그인 cycle Γ 와 유리형 함수에 대해 극까지 세고, 정칙함수 h 를 곱한 꼴도 진술한다. 감는 수가 0 이 아닌 영점이 유한 개라는 것과 U 를 줄여 그런 영점만 남기는 것은 출처에서 Exercises 5.4.1, 5.4.2 이고, 이 항목의 (1)과 (2)의 증명이 단순 닫힌 곡선에서 그것을 보인다. 출처 p.137 은 감는 수가 1 인 점들을 'inside of Γ' 로 생각한다고 적고, 닫힌 경로 γ 에서 f′/f 의 적분을 2πi 로 나눈 것이 f∘γ 의 0 둘레의 감는 수와 같다는 식을 둔다. 이 항목의 (2)의 (i)은 γ 가 연속이기만 한 매개화에서도 성립하는 꼴이고, 증명에서 꺾은선으로 바꾸어 출처의 식을 쓴다. (3)은 Theorem 5.4.2 와 Corollary 5.4.3 의 정칙함수의 경우이다. 출처의 증명은 주 로그와 f/g 를 합성하는 것이고, 이 항목은 목줄 보조정리를 쓴다. 출처 p.140 은 이 정리를 목줄을 한 개와 주인이 기둥을 도는 이야기로 설명하고, 목줄 보조정리가 그 이야기와 같은 생각이다. 예시 '정사각형 안의 영점의 개수'는 4차 다항식의 단위원 안의 영점을 루셰 정리로 세는 출처의 Example 5.4.5 와 같은 종류이고, 이 항목은 정사각형에서 센다. 고전적인 꼴은 출처 pp.139–140 이 다룬다. (4)는 Exercise 5.4.12(닫힌 단위원판에서 경계의 값과 안의 값 하나로 상이 단위원판을 포함함을 보이는 문제)와 같은 생각, 곧 f − w 의 영점의 개수가 w 에 따라 바뀌지 않는다는 것을 쓴다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Theorem argprinc, source/sec_argprinc.ptx:96–121; Theorem rouche, source/sec_argprinc.ptx:191–206; Example roucheexample, source/sec_argprinc.ptx:212–248; 9장 연습문제 ex_9_1, source/exercises-chap9.ptx:406–442"
    checked: original
    note: "출처의 두 정리는 영역 G 에서 0 과 호모토픽한 'positively oriented, simple, closed, piecewise smooth path' 에 대한 것이다. Theorem argprinc 는 유리형 함수에서 영점의 수에서 극의 수를 뺀 것을, Theorem rouche 는 |f| > |g| 인 꼴((3)의 뒷부분)을 진술한다. 이 항목은 호모토피 조건 대신 곡선과 그 안쪽이 정의역에 포함된다고 가정한다. 예시 '정사각형 안의 영점의 개수'처럼 다항식의 영점을 루셰 정리로 세는 것은 원 위에서 하는 출처의 Example roucheexample(z⁵ + z⁴ + z³ + z² + z + 1)과 연습문제 ex_9_1(z⁴ − 5z + 1 등)에도 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathcal{J}$는 $\mathbb{C}$의 [[simple-closed-curve|단순 닫힌 곡선]]이고, 매개화도 그 항목의 것이다. 안쪽 $\operatorname{ins}(\mathcal{J})$와 바깥쪽 $\operatorname{outs}(\mathcal{J})$는 [[jordan-curve-theorem|조르당 곡선 정리]], "반시계 방향으로 돈다"는 매개화에 대해서는 [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2), 닫힌 경로열에 대해서는 [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (3)의 것이다. $W$는 [[winding-number|감는 수]], 정칙함수와 도함수 $f'$은 [[complex-derivative|복소 미분]]의 것이다. 영점과 그 분류의 (가), (나), 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]], 유한집합 위의 합 $\sum_{z \in Z}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이고 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq G$이며, $f, g : G \to \mathbb{C}$는 정칙함수이다.

1. (안쪽의 영점의 개수) $\mathcal{J}$의 모든 점 $z$에서 $f(z) \ne 0$이라 하자. 그러면 $\operatorname{ins}(\mathcal{J})$에 있는 $f$의 영점 전체의 집합 $Z$는 유한집합이고, $Z$의 모든 점에서 영점의 분류의 (나)가 성립한다. $z \in Z$의 중복도를 $m(z)$라 할 때
   $$
   N(f; \mathcal{J}) = \sum_{z \in Z} m(z)
   $$
   로 쓰고, 이것을 $\operatorname{ins}(\mathcal{J})$에 있는 $f$의 **중복도로 센 영점의 개수**라 한다. 이것은 $0$ 이상인 정수이고, $0$인 것은 정확히 $\operatorname{ins}(\mathcal{J})$에 $f$의 영점이 없을 때이다. $\mathcal{J}$가 중심이 $a$이고 반지름이 $r$인 원이면 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 $N(f; a, r)$와 같다.
2. (**편각 원리**) $\mathcal{J}$의 모든 점 $z$에서 $f(z) \ne 0$이라 하자.
   - (i) $\gamma$가 $\mathcal{J}$를 반시계 방향으로 도는 매개화이면 $f \circ \gamma$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으며
     $$
     W(f \circ \gamma, 0) = N(f; \mathcal{J})
     $$
     이다.
   - (ii) $\Gamma$가 $\mathcal{J}$를 반시계 방향으로 도는 닫힌 경로열이면
     $$
     \frac{1}{2\pi i} \int_{\Gamma} \frac{f'}{f} = N(f; \mathcal{J})
     $$
     이다. 여기서 $f'/f$는 $f(z) \ne 0$인 $z \in G$ 전체의 집합에서 정해진 함수이다.
3. (**루셰 정리**) $\mathcal{J}$의 모든 점 $z$에서
   $$
   |f(z) - g(z)| < |f(z)| + |g(z)|
   $$
   라 하자. 그러면 $\mathcal{J}$의 모든 점 $z$에서 $f(z) \ne 0$, $g(z) \ne 0$이고 $N(f; \mathcal{J}) = N(g; \mathcal{J})$이다. 특히 $\mathcal{J}$의 모든 점 $z$에서 $|g(z)| < |f(z)|$이면 $N(f + g; \mathcal{J}) = N(f; \mathcal{J})$이다.
4. (**곡선 위에서 단사인 정칙함수**) $f$를 $\mathcal{J}$로 제한한 것이 단사라 하자($\mathcal{J}$ 위에 영점이 있어도 된다). 그러면 다음이 성립한다.
   - (i) $\mathcal{J}' = f(\mathcal{J})$는 단순 닫힌 곡선이고, $\gamma$가 $\mathcal{J}$를 반시계 방향으로 도는 매개화이면 $f \circ \gamma$는 $\mathcal{J}'$을 반시계 방향으로 도는 매개화이다.
   - (ii) $f$를 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J})$로 제한한 것은 단사이고 $f(\operatorname{ins}(\mathcal{J})) = \operatorname{ins}(\mathcal{J}')$이다.
   - (iii) $\operatorname{ins}(\mathcal{J})$의 모든 점 $z$에서 $f'(z) \ne 0$이다.
:::

:::english
$\mathcal{J}$ is a simple closed curve in $\mathbb{C}$, and parametrizations are as in the entry on simple closed curves. The inside $\operatorname{ins}(\mathcal{J})$ and the outside $\operatorname{outs}(\mathcal{J})$ are as in the entry on the Jordan curve theorem; "traverses counterclockwise" is, for parametrizations, that of (2) of the entry on the winding number of a simple closed curve, and, for closed chains of paths, that of (3) of the entry on the residue theorem in terms of winding numbers. $W$ is the winding number; holomorphic functions and derivatives $f'$ are as in the entry on the complex derivative. Zeros, the cases (가) and (나) of their classification, and multiplicities are as in the entry on zeros of holomorphic functions, and the sum $\sum_{z \in Z}$ over a finite set as in its entry.

Below, $G$ is an open set of $\mathbb{C}$ with $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq G$, and $f, g : G \to \mathbb{C}$ are holomorphic.

1. (The number of zeros inside) Suppose that $f(z) \ne 0$ at every point $z$ of $\mathcal{J}$. Then the set $Z$ of all zeros of $f$ in $\operatorname{ins}(\mathcal{J})$ is finite, and case (나) of the classification of zeros holds at every point of $Z$. Writing $m(z)$ for the multiplicity of $z \in Z$, we put
   $$
   N(f; \mathcal{J}) = \sum_{z \in Z} m(z)
   $$
   and call this the **number of zeros of $f$ in $\operatorname{ins}(\mathcal{J})$ counted with multiplicity**. It is an integer that is at least $0$, and it is $0$ exactly when $f$ has no zeros in $\operatorname{ins}(\mathcal{J})$. If $\mathcal{J}$ is the circle with center $a$ and radius $r$, it equals the number $N(f; a, r)$ of the entry on the number of zeros in a disk.
2. (**The argument principle**) Suppose that $f(z) \ne 0$ at every point $z$ of $\mathcal{J}$.
   - (i) If $\gamma$ is a parametrization that traverses $\mathcal{J}$ counterclockwise, then $f \circ \gamma$ is a continuous path in $\mathbb{C}$ whose initial and terminal points agree, $0$ is not in its image, and
     $$
     W(f \circ \gamma, 0) = N(f; \mathcal{J}).
     $$
   - (ii) If $\Gamma$ is a closed chain of paths that traverses $\mathcal{J}$ counterclockwise, then
     $$
     \frac{1}{2\pi i} \int_{\Gamma} \frac{f'}{f} = N(f; \mathcal{J}).
     $$
     Here $f'/f$ is the function defined on the set of all $z \in G$ with $f(z) \ne 0$.
3. (**Rouché's theorem**) Suppose that
   $$
   |f(z) - g(z)| < |f(z)| + |g(z)|
   $$
   at every point $z$ of $\mathcal{J}$. Then $f(z) \ne 0$ and $g(z) \ne 0$ at every point $z$ of $\mathcal{J}$, and $N(f; \mathcal{J}) = N(g; \mathcal{J})$. In particular, if $|g(z)| < |f(z)|$ at every point $z$ of $\mathcal{J}$, then $N(f + g; \mathcal{J}) = N(f; \mathcal{J})$.
4. (**Holomorphic functions that are injective on the curve**) Suppose that the restriction of $f$ to $\mathcal{J}$ is injective ($f$ may have a zero on $\mathcal{J}$). Then the following hold.
   - (i) $\mathcal{J}' = f(\mathcal{J})$ is a simple closed curve, and if $\gamma$ is a parametrization that traverses $\mathcal{J}$ counterclockwise, then $f \circ \gamma$ is a parametrization that traverses $\mathcal{J}'$ counterclockwise.
   - (ii) The restriction of $f$ to $\mathcal{J} \cup \operatorname{ins}(\mathcal{J})$ is injective, and $f(\operatorname{ins}(\mathcal{J})) = \operatorname{ins}(\mathcal{J}')$.
   - (iii) $f'(z) \ne 0$ at every point $z$ of $\operatorname{ins}(\mathcal{J})$.
:::

## 직관

$f(z) = (z - b)^m$이면 $z$가 $b$ 둘레를 한 바퀴 도는 동안 $f(z)$는 $0$ 둘레를 $m$바퀴 돕니다. 영점이 여럿이면 바퀴 수가 더해지고, 바깥쪽에 있는 영점은 보태는 것이 없습니다. 그래서 곡선 위의 값만 보고 안쪽의 영점의 개수를 알 수 있습니다. [[argument-principle-on-circles|원 위의 편각 원리]]와 [[rouche-theorem|루셰 정리]]가 원에서 말한 것을 아무 단순 닫힌 곡선에서 말할 수 있는 것은, 안쪽의 점에서 감는 수가 모두 $1$이고 바깥쪽의 점에서 모두 $0$이기 때문입니다.

(3)은 감는 수가 조금 흔들어도 바뀌지 않는다는 사실의 다른 얼굴입니다. 가정의 부등식은 $f(z)$와 $g(z)$가 $0$을 사이에 두고 마주 보는 일이 없다는 뜻입니다.

(4)는 경계의 정보가 안쪽을 정한다는 것을 보여 줍니다. $f$가 곡선 위에서 단사이면 $f \circ \gamma$는 다시 단순 닫힌 곡선의 매개화이므로 어떤 점 둘레의 감는 수도 $1$, $0$, $-1$ 가운데 하나입니다. 그런데 그 수는 안쪽에 있는 $f(z) = w$의 해의 개수이기도 해서 음수일 수 없고, $\mathcal{J}'$의 안쪽에 있는 $w$에서는 $1$이 됩니다. 해가 정확히 하나라는 것이 곧 안쪽에서의 단사와 전사입니다. 정칙함수가 방향을 뒤집지 않는다는 것도 여기서 나옵니다.

## 증명

:::idea
(1)은 일치 정리와 콤팩트성으로 보인다. (2)에서는 매개화가 연속이기만 하므로, 먼저 $\gamma$를 가까운 꺾은선으로 바꾸어도 감는 수가 바뀌지 않음을 목줄 보조정리로 보이고, 꺾은선에서 $f'/f$의 적분을 두 가지로 셈한다. (3)은 목줄 보조정리와 (2)이고, (4)는 (2)를 $f - w$에 쓴 것이다.
:::

:::hint
영점이 곡선 바로 바깥에 무한히 많이 있을 수도 있다. $G$를 어떤 열린집합으로 바꾸면 그런 영점을 치울 수 있는가?
:::

:::hint
(4)에서 $w \notin \mathcal{J}'$이면 $W(f \circ \gamma, w)$를 두 가지로 읽을 수 있다. 하나는 $\mathcal{J}'$에 대한 감는 수이고, 다른 하나는 무엇의 개수인가?
:::

:::proof
$K = \mathcal{J} \cup \operatorname{ins}(\mathcal{J})$로 두자. [[jordan-curve-theorem|조르당 곡선 정리]]의 (3)에 의해 $K$는 콤팩트이다.

**(1).** 같은 정리의 (1)에 의해 $I = \operatorname{ins}(\mathcal{J})$는 공집합이 아닌 열린집합이고 경로연결이므로 연결이다. 곧 $I$는 [[zero-derivative-on-a-region|영역]]이다. $I$의 모든 점에서 $f = 0$이라 해 보자. $\mathcal{J}$의 점 $p$는 $\partial I$의 점이므로(같은 정리의 (2)), $f$의 연속에 의해 $f(p) = 0$이 되어 가정과 어긋난다. 따라서 $f(w) \ne 0$인 $w \in I$가 있고, [[identity-theorem|일치 정리]]의 (4)에 의해 $f|_I$의 모든 영점에서 $f|_I$에 대한 (나)가 성립한다. $z \in Z$에서 $f$에 대한 (가)가 성립하면 $z$를 중심으로 하는 어떤 열린 공에서 $f = 0$이고, 그 공을 $I$에 들도록 줄이면 $f|_I$에 대한 (가)가 성립하여 모순이다. 따라서 $z$에서 $f$에 대한 (나)가 성립한다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)).

$K$에 있는 $f$의 영점은 모두 $I$에 있으므로 $Z$의 점이다. $\mathcal{V}$를 $Z$의 원소를 많아야 하나 품는 열린 공 전체의 집합족이라 하자. $z \in K$이면 $z$를 품는 $\mathcal{V}$의 원소가 있다. $f(z) \ne 0$이면 $f$의 연속에 의해, $z \in Z$이면 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해 그렇다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (3)에 의해 $K$를 덮는 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다. $\mathcal{F}$의 원소 가운데 $Z$의 원소를 정확히 하나 품는 것 전체의 집합은 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 1), 그런 공을 그것이 품는 $Z$의 원소로 보내는 함수는 $Z$로의 전사이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $Z$는 유한집합이다.

중복도는 자연수이므로 $N(f; \mathcal{J})$는 $0$ 이상인 정수이고, $Z = \emptyset$일 때만 $0$이다. $\mathcal{J}$가 중심이 $a$이고 반지름이 $r$인 원이면 [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (i)에 의해 $\operatorname{ins}(\mathcal{J}) = B(a, r)$이므로, [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (1)에 의해 두 수는 같다.

**(2).** *준비.* $z \in G$이고 $z$가 $K$에 들지 않는 $f$의 영점이 아닐 때 $z \in V$라 하여 $V \subseteq G$를 정한다. $K \subseteq V$이고 $V$에 있는 $f$의 영점은 $Z$의 점뿐이다. $V$는 열린집합이다. $z \in V$이고 $f(z) \ne 0$이면 $z$를 중심으로 하고 $f$의 영점을 품지 않는 열린 공이 $G$ 안에 있고, $z \in Z$이면 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (2)에 의해 $z$ 밖의 영점을 품지 않는 열린 공이 $G$ 안에 있기 때문이다. $V_0 = V - Z$로 두면 $V_0$도 열린집합이고 $\mathcal{J} \subseteq V_0$이며 $V_0$에서 $f \ne 0$이다.

*상수 $\rho$.* $\mathcal{J}$는 콤팩트이므로 $\mathcal{J}$에서 $|f|$의 최솟값 $\mu$가 있고 $\mu > 0$이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (ii)). $V_0 \ne \mathbb{C}$이면 닫힌집합 $\mathbb{C} - V_0$까지의 거리는 $\mathcal{J}$에서 연속이고 양수이므로([[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)) 최솟값 $\rho_1 > 0$을 갖는다(복소평면의 콤팩트 집합의 (4)의 (i)). $V_0 = \mathbb{C}$이면 $\rho_1 = 1$로 둔다. 또 $f$를 거리공간 $V_0$에서 $\mathbb{C}$로 가는 연속 사상으로 보면, [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 실수 $\rho_2 > 0$이 있어 $p \in \mathcal{J}$, $q \in V_0$, $|p - q| < \rho_2$이면 $|f(p) - f(q)| < \mu$이다. $\rho$를 $\rho_1$과 $\rho_2$ 가운데 작은 쪽이라 하자. 그러면 $p \in \mathcal{J}$, $q \in \mathbb{C}$, $|p - q| < \rho$일 때
$$
\begin{aligned}
&q \in V_0, \\
&|f(q) - f(p)| < |f(p)|, \\
&|q - p| < |p - b| \quad (b \in \mathbb{C} - V_0)
\end{aligned}
$$
이다.

*꺾은선.* $\gamma$를 (i)의 매개화라 하자. $f \circ \gamma$는 연속이고 $f(\gamma(0)) = f(\gamma(1))$이며 $\mathcal{J}$에서 $f \ne 0$이므로 $0$은 그 상에 들지 않는다. $\gamma$는 콤팩트한 $[0, 1]$에서 고르게 연속이므로(인용한 항목의 (1)) 자연수 $n$이 있어 $|s - t| \le 1/n$이면 $|\gamma(s) - \gamma(t)| < \rho$이다. $0 \le j \le n$에서 $q_j = \gamma(j/n)$이라 하고, 선분 경로([[path-in-the-complex-plane|경로]]의 (2))의 열 $\Delta = (\sigma_{q_0, q_1}, \dots, \sigma_{q_{n-1}, q_n})$을 잡자. $q_0 = q_n$이므로 $\Delta$는 닫힌 경로열이다. $\Delta$를 나눔점 $j/n$으로 이어 매긴 연속 경로를 $\delta$라 하면, $t = (j - 1 + s)/n$($0 \le s \le 1$)에서
$$
\begin{aligned}
&|\delta(t) - \gamma(t)| \\
&\; \le (1 - s)\,|q_{j-1} - \gamma(t)| \\
&\quad + s\,|q_j - \gamma(t)| \\
&\; < \rho
\end{aligned}
$$
이다. 따라서 $\delta$의 상, 곧 $\Delta$의 상은 $V_0$의 부분집합이다. [[dog-on-a-leash|목줄 보조정리]]의 (2)에 의해
$$
\begin{aligned}
&W(f \circ \delta, 0) = W(f \circ \gamma, 0), \\
&W(\delta, b) = W(\gamma, b) \quad (b \in \mathbb{C} - V_0)
\end{aligned}
$$
이다. $b \in \mathbb{C} - V$이면 $b \notin K$, 곧 $b \in \operatorname{outs}(\mathcal{J})$이므로 $W(\Delta, b) = W(\gamma, b) = 0$이고, $z \in Z$이면 $z \in \operatorname{ins}(\mathcal{J})$이므로 $W(\Delta, z) = 1$이다([[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1), (2)).

*적분을 두 가지로 셈하기.* $h = f'/f : V_0 \to \mathbb{C}$는 정칙함수이다([[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)과 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). $Z$의 점을 서로 다르게 늘어놓은 것을 $z_1, \dots, z_l$이라 하면, [[residue-of-logarithmic-derivative|로그 도함수의 유수]]의 (1)의 (iii)에 의해 $\operatorname{Res}(h, z_k) = m(z_k)$이다. [[general-residue-theorem|감는 수로 쓴 유수 정리]]의 (1)을 열린집합 $V$, 닫힌 경로열 $\Delta$ 하나로 된 유한 열과 $Z$에 쓰면
$$
\begin{aligned}
\int_\Delta h &= 2\pi i \sum_{k=1}^{l} m(z_k) \\
&= 2\pi i\, N(f; \mathcal{J})
\end{aligned}
$$
이다.

한편 $\Lambda = (\lambda_1, \dots, \lambda_k)$가 상이 $V_0$의 부분집합인 닫힌 경로열이고 $\eta$가 $\Lambda$를 이어 매긴 연속 경로이면
$$
\int_\Lambda h = 2\pi i\, W(f \circ \eta, 0)
$$
이다. 이것을 이 증명에서 적분의 등식이라 부르자. 실제로 $[a_j, b_j]$ 위의 C¹ 경로 $\lambda_j$마다 $f \circ \lambda_j$는 C¹ 경로이고 $(f \circ \lambda_j)'(t) = f'(\lambda_j(t))\,\lambda_j'(t)$이므로([[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)), 경로 적분의 정의에 의해
$$
\begin{aligned}
\int_{\lambda_j} \frac{f'}{f} &= \int_{a_j}^{b_j} \frac{f'(\lambda_j(t))\,\lambda_j'(t)}{f(\lambda_j(t))}\,dt \\
&= \int_{f \circ \lambda_j} \frac{1}{\zeta}\,d\zeta
\end{aligned}
$$
이다. $(f \circ \lambda_1, \dots, f \circ \lambda_k)$는 $0$이 상에 들지 않는 닫힌 경로열이고 $f \circ \eta$는 그것을 이어 매긴 연속 경로이므로, 더하고 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (1)의 (i)을 쓰면 된다.

(i) 적분의 등식을 $\Delta$와 $\delta$에 쓰면 $2\pi i\, W(f \circ \delta, 0) = \int_\Delta h = 2\pi i\, N(f; \mathcal{J})$이고, $W(f \circ \delta, 0) = W(f \circ \gamma, 0)$이다.

(ii) $\Gamma$를 이어 매긴 연속 경로 가운데 $\mathcal{J}$를 반시계 방향으로 도는 매개화 $\eta$가 있다. $\Gamma$의 상은 $\mathcal{J} \subseteq V_0$이므로 적분의 등식과 (i)에 의해 $\int_\Gamma h = 2\pi i\, W(f \circ \eta, 0) = 2\pi i\, N(f; \mathcal{J})$이다.

**(3).** $z \in \mathcal{J}$에서 $f(z) = 0$이면 가정이 $|g(z)| < |g(z)|$가 되므로 $f(z) \ne 0$이고, 같은 까닭으로 $g(z) \ne 0$이다. $\mathcal{J}$를 반시계 방향으로 도는 매개화 $\gamma$를 잡으면([[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (2)), [[dog-on-a-leash|목줄 보조정리]]의 (1)에 의해 $W(f \circ \gamma, 0) = W(g \circ \gamma, 0)$이다. (2)의 (i)에 의해 $N(f; \mathcal{J}) = N(g; \mathcal{J})$이다. $|g| < |f|$인 경우에는 $|(f + g) - f| = |g| < |f| \le |f + g| + |f|$이므로 앞의 결과를 $f + g$와 $f$에 쓴다.

**(4).** $\gamma$를 $\mathcal{J}$를 반시계 방향으로 도는 매개화라 하자. $f \circ \gamma$는 연속이고 $f(\gamma(0)) = f(\gamma(1))$이며 $[0, 1)$에서 단사이므로, [[simple-closed-curve|단순 닫힌 곡선]]의 (1)의 (ii)에 의해 그 상 $\mathcal{J}'$은 단순 닫힌 곡선이고 $f \circ \gamma$는 그 매개화이다. [[winding-number-of-a-simple-closed-curve|단순 닫힌 곡선의 감는 수]]의 (1)에 의해 $\varepsilon \in \{1, -1\}$이 있어 $W(f \circ \gamma, w)$는 $w \in \operatorname{ins}(\mathcal{J}')$이면 $\varepsilon$, $w \in \operatorname{outs}(\mathcal{J}')$이면 $0$이다.

$w \in \mathbb{C} - \mathcal{J}'$이라 하자. $z$에서의 값이 $f(z) - w$인 정칙함수를 $f - w$로 쓰면 $\mathcal{J}$에서 $f - w \ne 0$이다. [[properties-of-winding-number|감는 수의 성질]]의 (1)과 (2)의 (i)에 의해
$$
\begin{aligned}
W(f \circ \gamma, w) &= W((f - w) \circ \gamma, 0) \\
&= N(f - w; \mathcal{J}) \ge 0
\end{aligned}
$$
이다. $\operatorname{ins}(\mathcal{J}') \ne \emptyset$이므로 $\varepsilon = 1$이고, (i)이 증명되었다. 또 $w \in \operatorname{ins}(\mathcal{J}')$이면 $N(f - w; \mathcal{J}) = 1$이므로 $f(z) = w$인 $z \in \operatorname{ins}(\mathcal{J})$가 정확히 하나 있고 그 중복도는 $1$이다. $w \in \operatorname{outs}(\mathcal{J}')$이면 그런 $z$가 없다.

따라서 $\operatorname{ins}(\mathcal{J}') \subseteq f(I) \subseteq \operatorname{ins}(\mathcal{J}') \cup \mathcal{J}'$이다. $\operatorname{ins}(\mathcal{J}')$은 공집합이 아닌 열린집합이라 원소가 둘 이상이므로 영역 $I$에서 $f$는 상수함수가 아니고, [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (ii)에 의해 $f(I)$는 열린집합이다. $w \in f(I) \cap \mathcal{J}'$이 있으면 [[jordan-curve-theorem|조르당 곡선 정리]]의 (2)에 의해 $w$를 품는 열린집합 $f(I)$가 $\operatorname{outs}(\mathcal{J}')$의 점을 품게 되어 모순이다. 그러므로 $f(I) = \operatorname{ins}(\mathcal{J}')$이다. $f$는 $I$에서 단사이고($\operatorname{ins}(\mathcal{J}')$의 $w$마다 해가 하나), $\mathcal{J}$에서 단사이며, 두 상 $\operatorname{ins}(\mathcal{J}')$과 $\mathcal{J}'$은 서로소이므로 $\mathcal{J} \cup I$에서 단사이다. (ii)가 증명되었다.

$z_0 \in I$이고 $w = f(z_0)$이면 $z_0$은 $f - w$의 중복도 $1$인 영점이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (ii)에 의해 $f'(z_0) = (f - w)'(z_0) \ne 0$이다. 이것이 (iii)이다.
:::

## 예시와 반례

:::example[정사각형 안의 영점의 개수]
$\mathcal{J}$를 $1 + i$, $-1 + i$, $-1 - i$, $1 - i$를 꼭짓점으로 하는 정사각형의 네 변의 합집합이라 하고 $p(z) = z^5 + 10z + 3$이라 합시다. [[jordan-curve-examples|단순 닫힌 곡선의 안쪽과 바깥쪽의 예]]의 (2)의 (ii)에 의해 $\mathcal{J}$는 단순 닫힌 곡선이고 안쪽은 $|x| < 1$, $|y| < 1$인 $x + yi$ 전체입니다.

$\mathcal{J}$의 점 $z = x + yi$에서는 $|z| \le \sqrt{2}$이므로 $|z^5| \le 4\sqrt{2} < 6$입니다. 한편 $|10z + 3|$은 $|10x + 3|$ 이상이고 $|10y|$ 이상입니다. $x = 1$이면 $13$ 이상, $x = -1$이면 $7$ 이상, $|y| = 1$이면 $10$ 이상이므로 언제나 $7$ 이상입니다. (3)에 의해 $N(p; \mathcal{J})$는 $10z + 3$의 영점의 개수와 같습니다. 그 영점은 안쪽의 점 $-\frac{3}{10}$ 하나이고 중복도는 $1$이므로, $p$는 이 정사각형의 안쪽에 영점을 정확히 하나 갖고 변 위에는 영점이 없습니다.
:::

:::example[직사각형을 제곱함수로 옮기기]
$\mathcal{J}$를 $1$, $2$, $2 + i$, $1 + i$를 꼭짓점으로 하는 직사각형의 네 변의 합집합, $f(z) = z^2$이라 합시다. $z^2 = w^2$이면 $z = w$이거나 $z = -w$이고, $\mathcal{J}$의 점은 모두 실수부가 양수이므로 $f$는 $\mathcal{J}$에서 단사입니다. (4)에 의해 $f$는 직사각형의 안쪽을 $\mathcal{J}' = f(\mathcal{J})$의 안쪽으로 일대일로 옮깁니다. $\mathcal{J}'$은 네 조각으로 되어 있습니다. 아래쪽 변은 $1$에서 $4$까지의 실수 위의 선분으로, 오른쪽 변은 $4 - y^2 + 4yi$($0 \le y \le 1$)로, 위쪽 변은 $x^2 - 1 + 2xi$($1 \le x \le 2$)로, 왼쪽 변은 $1 - y^2 + 2yi$($0 \le y \le 1$)로 갑니다. 안쪽을 직접 조사하지 않고도 상을 알 수 있습니다.
:::

:::counterexample[안쪽의 한 점에서 정해지지 않은 $1/z$]
$\mathcal{J}$를 단위원, $G = \mathbb{C} - \{0\}$, $f(z) = 1/z$이라 합시다. $f$는 $G$에서 정칙이고 $\mathcal{J}$에서 단사이며 $0$이 아닙니다. $\gamma(s) = \cos 2\pi s + i \sin 2\pi s$이면 $f(\gamma(s)) = \overline{\gamma(s)}$이므로 $W(f \circ \gamma, 0) = -1$입니다. 이것은 영점의 개수가 될 수 없고, $f \circ \gamma$는 단위원을 시계 방향으로 돕니다. 안쪽의 점 $0$이 $G$에 들지 않아 $\mathcal{J} \cup \operatorname{ins}(\mathcal{J}) \subseteq G$라는 가정이 깨졌습니다. 다른 가정은 모두 성립합니다.
:::

## 확인 질문

:::check[$W(f \circ \gamma, 0) = 0$이면 안쪽에 영점이 없는가?]
$f$가 이 항목의 가정을 만족하면 그렇습니다. (2)의 (i)에 의해 $N(f; \mathcal{J}) = 0$이고, (1)에 의해 안쪽에 영점이 없습니다. 중복도는 모두 양수라 서로 지워지지 않습니다. 안쪽에 극이 있는 함수에서는 이렇게 말할 수 없습니다. 예를 들어 $\dfrac{z - 1/2}{z + 1/2}$은 단위원 안에 영점이 있지만, 단위원을 한 바퀴 돌 때 분자와 분모가 $0$ 둘레를 한 번씩 돌아 몫의 감는 수는 $0$입니다.
:::

:::check[안쪽에서 단사인 정칙함수는 $\mathcal{J}$에서도 단사인가?]
아닐 수 있습니다. $\mathcal{J}$를 반원판 $\{z : |z| \le 1,\ \operatorname{Im} z \ge 0\}$의 경계라 하고 $f(z) = z^2$이라 합시다. 안쪽의 점은 모두 허수부가 양수이므로 $f$는 안쪽에서 단사입니다. 그런데 $\frac12$과 $-\frac12$은 모두 $\mathcal{J}$의 점이고 $f$의 값이 같습니다. (4)는 $\mathcal{J}$에서의 단사에서 안쪽의 단사를 얻는 한 방향의 정리입니다.
:::
