---
title: 팽창–제한 완전열
title_en: The Inflation–Restriction Exact Sequence
aliases: [팽창-제한 완전열, 팽창과 제한의 완전열, 정규부분군과 코호몰로지의 완전열, inflation-restriction sequence, inflation-restriction exact sequence]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 정규부분군이 있으면 1차 코호몰로지에서 몫군의 것이 큰 군의 것 안에 팽창으로 들어가고, 그 상은 정규부분군에 제한하면 0 이 되는 류 전체이다. 정규부분군의 지표가 유한하고 낮은 차수의 코호몰로지가 0 이면 높은 차수에서도 그렇다. 정규부분군의 위수를 곱하는 것이 계수에서 전단사이면 팽창이 동형사상이 된다.
requires: [group, normal-subgroup, quotient-group, lagrange-theorem, exact-sequence-of-modules, g-module, invariants-and-norm-map, cohomology-groups-of-a-group, group-order-annihilates-cohomology, low-degree-cocycles, low-degree-exact-sequence, second-cohomology-classifies-extensions, long-exact-sequence-in-group-cohomology, coinduced-module-of-functions, dimension-shifting, restriction-and-inflation, conjugation-on-group-cohomology]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절, Proposition 2.8 p.18"
    checked: original
    note: "출처는 1차를 코사이클로 직접 보이고 차원 이동으로 귀납한다. 이 항목도 같은 줄거리이다. 출처는 지표에 관한 조건 없이 진술하고, 이 항목은 (2)에서 지표가 유한하다고 가정한다. 그 가정은 N-가군으로 본 함수의 가군의 코호몰로지가 0 이라는 것과, 몫군에 대한 긴 완전열의 들어올림 조건에 쓴다. 귀납 단계에 필요한 두 사실, 곧 불변원의 열이 완전하다는 것과 연결 준동형이 팽창과 바뀐다는 것을 이 항목은 따로 확인한다. 둘 다 아래의 class-field-theory-lean 에 보조정리로 있다."
  - ref: class-field-theory-lean
    loc: "Functors/InflationRestriction.lean:44 (quotientToInvariantsFunctor'_shortExact_ofShortExact), 89 (IsoNext), 121 (inflation_restriction_mono), 143 (inflation_restriction_exact); Functors/Inflation.lean:132 (infl_δ_naturality)"
    checked: original
    note: "출처도 H¹(N, A) = 0 에서 N-불변원의 짧은 완전열을 얻고 차원 이동으로 귀납한다. (2)의 증명의 줄거리가 이것과 같다. 출처의 진술에는 지표에 관한 조건이 없다."
  - ref: mathlib4-group-cohomology
    loc: "RepresentationTheory/Homological/GroupCohomology/Functoriality.lean:376 (팽창의 단사성), 389 (H1InfRes_exact)"
    checked: original
    note: "(1)의 팽창 사상이 단사라는 것과 가운데 자리의 완전성이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며 $N$이 $G$의 [[normal-subgroup|정규부분군]], $A$가 [[g-module|G-가군]]이라 하자. $G/N$-가군 $A^N$은 [[invariants-and-norm-map|불변원과 노름 사상]]의 (6)의 것, $H^n$은 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것, $\operatorname{res}$와 $\operatorname{inf}$는 [[restriction-and-inflation|제한 사상과 팽창 사상]]의 것이다. $H^n(N, A)$는 [[conjugation-on-group-cohomology|켤레가 코호몰로지에 하는 일]]의 (7)의 작용으로 $G/N$-가군이고, 같은 항목에 의해 $\operatorname{res}_N^G$의 값은 $H^n(N, A)^{G/N}$에 속한다. 완전하다는 것은 아벨군을 $\mathbb{Z}$-가군으로 본 [[exact-sequence-of-modules|가군의 완전열과 짧은 완전열]]의 것이다. 다음이 성립한다.

1. (1차) $G$와 $N$이 무엇이든
   $$
   \begin{aligned}
   0 &\to H^1(G/N, A^N) \\
   &\xrightarrow{\operatorname{inf}} H^1(G, A) \\
   &\xrightarrow{\operatorname{res}} H^1(N, A)^{G/N}
   \end{aligned}
   $$
   은 완전열이다. 화살표는 $\operatorname{inf}_{G/N}^G$와 $\operatorname{res}_N^G$이다.
2. (높은 차수) $N$의 [[lagrange-theorem|지표]]가 유한하고 $n \ge 2$가 정수이며, $1 \le i \le n - 1$인 모든 정수 $i$에서 $H^i(N, A) = \{0\}$이라 하자. 그러면
   $$
   \begin{aligned}
   0 &\to H^n(G/N, A^N) \\
   &\xrightarrow{\operatorname{inf}} H^n(G, A) \\
   &\xrightarrow{\operatorname{res}} H^n(N, A)^{G/N}
   \end{aligned}
   $$
   은 완전열이다. 또 $1 \le i \le n - 1$이면 $\operatorname{inf}_{G/N}^G : H^i(G/N, A^N) \to H^i(G, A)$는 동형사상이다.
3. (정규부분군의 위수가 계수에서 뒤집히는 경우) $N$이 유한군이고, 각 $a \in A$를 $|N| \cdot a$로 보내는 함수 $A \to A$가 전단사라 하자.
   - (i) $\operatorname{inf}_{G/N}^G : H^1(G/N, A^N) \to H^1(G, A)$는 동형사상이다.
   - (ii) $N$의 지표가 유한하면, 곧 $G$가 유한군이면, $n \ge 1$인 모든 정수 $n$에서 $\operatorname{inf}_{G/N}^G : H^n(G/N, A^N) \to H^n(G, A)$는 동형사상이다.
:::

:::english
Let $G$ be a group with identity $e$, $N$ a normal subgroup of $G$ and $A$ a $G$-module. The $G/N$-module $A^N$ is that of (6) of the entry on invariants and the norm map, $H^n$ is that of the entry on cohomology groups, and $\operatorname{res}$ and $\operatorname{inf}$ are those of the entry on restriction and inflation. $H^n(N, A)$ is a $G/N$-module by the action of (7) of the entry on conjugation on group cohomology, and by the same entry the values of $\operatorname{res}_N^G$ lie in $H^n(N, A)^{G/N}$. Exactness is that of the entry on exact sequences of modules, abelian groups being viewed as $\mathbb{Z}$-modules. The following hold.

1. (Degree 1) For any $G$ and $N$,
   $$
   \begin{aligned}
   0 &\to H^1(G/N, A^N) \\
   &\xrightarrow{\operatorname{inf}} H^1(G, A) \\
   &\xrightarrow{\operatorname{res}} H^1(N, A)^{G/N}
   \end{aligned}
   $$
   is exact. The arrows are $\operatorname{inf}_{G/N}^G$ and $\operatorname{res}_N^G$.
2. (Higher degrees) Suppose that $N$ has finite index, $n \ge 2$ is an integer, and $H^i(N, A) = \{0\}$ for all integers $i$ with $1 \le i \le n - 1$. Then
   $$
   \begin{aligned}
   0 &\to H^n(G/N, A^N) \\
   &\xrightarrow{\operatorname{inf}} H^n(G, A) \\
   &\xrightarrow{\operatorname{res}} H^n(N, A)^{G/N}
   \end{aligned}
   $$
   is exact. Moreover $\operatorname{inf}_{G/N}^G : H^i(G/N, A^N) \to H^i(G, A)$ is an isomorphism for $1 \le i \le n - 1$.
3. (When the order of the normal subgroup is invertible on the coefficients) Suppose that $N$ is finite and that the function $A \to A$ sending each $a \in A$ to $|N| \cdot a$ is bijective.
   - (i) $\operatorname{inf}_{G/N}^G : H^1(G/N, A^N) \to H^1(G, A)$ is an isomorphism.
   - (ii) If $N$ has finite index, that is, if $G$ is finite, then $\operatorname{inf}_{G/N}^G : H^n(G/N, A^N) \to H^n(G, A)$ is an isomorphism for every integer $n \ge 1$.
:::

## 직관

$G$의 $1$-코사이클이 $N$ 위에서 $0$이면, 그 값은 $N$의 왼쪽 잉여류마다 일정합니다. 게다가 $N$이 정규부분군이라서 $N$의 원소를 왼쪽에 곱해도 값이 그대로이고, 이것은 값이 $N$의 작용으로 움직이지 않는다는 뜻입니다. 그래서 이 코사이클은 $G/N$에서 $A^N$으로 가는 코사이클입니다. $N$에서 류만 $0$이면 코경계 하나를 빼서 이 경우로 만들 수 있습니다. 이것이 $1$차의 완전열입니다.

$2$차부터는 같은 일이 그대로 되지 않습니다. $N$에 제한하면 $0$이지만 $G/N$에서 오지 않은 류도, 팽창하면 $0$이 되는 류도 있을 수 있습니다. 방해하는 것은 $N$의 더 낮은 차수의 코호몰로지입니다. 그것이 모두 $0$이면 차원 이동으로 $1$차까지 끌어내릴 수 있습니다.

(2)에서 지표가 유한하다는 조건은 두 곳에 쓰입니다. $G$로 만든 $M_G(A)$를 $N$-가군으로 보았을 때 코호몰로지가 $1$차부터 $0$이라는 것을 쓰려면 $N$의 왼쪽 대표계가 필요하고, $G/N$에 대한 긴 완전열을 쓰려면 들어올림 조건이 필요합니다. (1)의 증명에는 고르는 일이 없어서 아무 조건도 필요하지 않습니다.

## 증명

:::idea
$1$차는 코사이클로 직접 보인다. 높은 차수는 $0 \to A \to M_G(A) \to A^{\uparrow} \to 0$의 연결 준동형으로 $A$의 $n$차를 $A^{\uparrow}$의 $(n-1)$차로 바꾸는 귀납법이다. $H^1(N, A) = \{0\}$이라는 가정이 이 열을 $N$의 불변원으로 줄여도 완전하게 해 준다.
:::

:::hint
$f'$이 $N$ 위에서 $0$인 $1$-코사이클이고 $x \in N$, $g \in G$이면, $xg = g(g^{-1}xg)$에서 $f'(xg)$를 두 가지로 계산한다.
:::

:::hint
$G/N$, $G$, $N$ 각각의 연결 준동형으로 $(n-1)$차의 열과 $n$차의 열을 잇는다. 세 연결 준동형이 모두 동형사상인 까닭은 무엇인가?
:::

:::proof
**(1)** 합성이 $0$인 것은 제한 사상과 팽창 사상의 (4)이다.

(단사) $f \in Z^1(G/N, A^N)$의 팽창이 $0$이라 하자. 모든 $g \in G$에서 $f(gN) = ga - a$인 $a \in A$가 있다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (1)에 의해 $f$는 $G/N$의 항등원 $N$에서 $0$이므로, $g \in N$이면 $ga - a = f(N) = 0$이다. 따라서 $a \in A^N$이고 $f(gN) = (gN)a - a$이므로 $[f] = 0$이다.

($H^1(G, A)$에서의 완전성) $f \in Z^1(G, A)$의 $N$으로의 제한의 류가 $0$이라 하자. 모든 $x \in N$에서 $f(x) = xa - a$인 $a \in A$가 있다. $f' = f - d^0a$, 곧 $f'(g) = f(g) - ga + a$로 두면 $f' \in Z^1(G, A)$, $[f'] = [f]$이고 $f'$은 $N$ 위에서 $0$이다. $g \in G$, $x \in N$이면
$$
\begin{aligned}
f'(gx) &= f'(g) + g\,f'(x) = f'(g), \\
f'(xg) &= f'(x) + x\,f'(g) \\
&= x\,f'(g)
\end{aligned}
$$
이다. $xg = g(g^{-1}xg)$이고 $g^{-1}xg \in N$이므로 첫 등식에 의해 $f'(xg) = f'(g)$이다. 따라서 $x\,f'(g) = f'(g)$이고 $f'(g) \in A^N$이다. 첫 등식에 의해 $f'(g)$는 $gN$으로 정해지므로 $\bar{f}(gN) = f'(g)$인 함수 $\bar{f} : G/N \to A^N$이 있고
$$
\begin{aligned}
\bar{f}(gN \cdot hN) &= f'(gh) \\
&= f'(g) + g\,f'(h) \\
&= \bar{f}(gN) + (gN)\bar{f}(hN)
\end{aligned}
$$
이다. 곧 $\bar{f} \in Z^1(G/N, A^N)$이고 $\operatorname{inf}_{G/N}^G[\bar{f}] = [f'] = [f]$이다.

**(2)** 앞의 주장을 $n \ge 2$에 대한 귀납법으로, 모든 $G$-가군 $A$에 대하여 보인다. $n = 2$이거나, $n \ge 3$이고 $n - 1$에서 성립한다고 하자. $A$가 $n$에 대한 가정을 만족한다고 하고
$$
0 \to A \to M_G(A) \to A^{\uparrow} \to 0
$$
을 [[dimension-shifting|차원 이동]]의 (1)의 짧은 완전열이라 하자. $M = M_G(A)$로 쓴다. 이 열은 $G$에 대하여 (다)를 만족한다. $G$, $N$에 대한 연결 준동형을 $\delta^i$, $\delta_N^i$이라 하자.

(불변원의 열) 불변원과 노름 사상의 (5)를 군 $N$에 쓰면 $A^N \to M^N$은 단사이고 그 상은 $M^N \to (A^{\uparrow})^N$의 핵이다. $H^1(N, A) = \{0\}$이므로 [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]의 (3)을 군 $N$에 쓰면 $M^N \to (A^{\uparrow})^N$은 전사이다. 두 화살표는 $G$-준동형을 제한한 것이므로 $G/N$-준동형이다. 따라서
$$
0 \to A^N \to M^N \to (A^{\uparrow})^N \to 0
$$
은 $G/N$-가군의 짧은 완전열이고, $N$의 지표가 유한하므로 $G/N$은 유한군이어서 들어올림 조건 (가)가 성립한다. 그 연결 준동형을 $\bar{\delta}^i$이라 하자.

(세 연결 준동형) $i = n - 1 \ge 1$이라 하자. [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (5)에 의해 $G/N$-가군으로서 $M^N \cong M_{G/N}(A)$이므로, 그 (3)에 의해 $j \ge 1$이면 $H^j(G/N, M^N) = \{0\}$이다. 따라서 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
&\bar{\delta}^{n-1} : H^{n-1}(G/N, (A^{\uparrow})^N) \\
&\qquad \to H^n(G/N, A^N)
\end{aligned}
$$
은 동형사상이다. 차원 이동의 (2)에 의해 $\delta^{n-1} : H^{n-1}(G, A^{\uparrow}) \to H^n(G, A)$는 동형사상이고, $N$의 지표가 유한하므로 그 (5)에 의해 $j \ge 1$이면 $\delta_N^j : H^j(N, A^{\uparrow}) \to H^{j+1}(N, A)$는 동형사상이다. 제한 사상과 팽창 사상의 (5)에 의해
$$
\begin{aligned}
\operatorname{inf}_{G/N}^G \circ \bar{\delta}^{n-1} &= \delta^{n-1} \circ \operatorname{inf}_{G/N}^G, \\
\operatorname{res}_N^G \circ \delta^{n-1} &= \delta_N^{n-1} \circ \operatorname{res}_N^G
\end{aligned}
$$
이다.

($(n-1)$차의 열) $n = 2$이면 $A^{\uparrow}$에 (1)을 쓴다. $n \ge 3$이면 $1 \le j \le n - 2$에서 $H^j(N, A^{\uparrow}) \cong H^{j+1}(N, A) = \{0\}$이므로 $A^{\uparrow}$에 $n - 1$에서의 귀납 가정을 쓴다. 어느 경우에도 $H^{n-1}(G/N, (A^{\uparrow})^N) \to H^{n-1}(G, A^{\uparrow})$는 단사이고, 그 상은 $\operatorname{res}_N^G : H^{n-1}(G, A^{\uparrow}) \to H^{n-1}(N, A^{\uparrow})$의 핵이다.

(옮기기) $\xi \in H^n(G/N, A^N)$이고 $\operatorname{inf}_{G/N}^G(\xi) = 0$이면, $\xi = \bar{\delta}^{n-1}(\zeta)$로 쓸 때 $\delta^{n-1}(\operatorname{inf}_{G/N}^G(\zeta)) = 0$이므로 $\zeta = 0$이고 $\xi = 0$이다. 합성이 $0$인 것은 제한 사상과 팽창 사상의 (4)이다. $\xi \in H^n(G, A)$이고 $\operatorname{res}_N^G(\xi) = 0$이라 하자. $\xi = \delta^{n-1}(\zeta)$로 쓰면 $\delta_N^{n-1}(\operatorname{res}_N^G(\zeta)) = 0$이므로 $\operatorname{res}_N^G(\zeta) = 0$이고, $\zeta = \operatorname{inf}_{G/N}^G(\eta)$인 $\eta$가 있다. 그러면 $\xi = \delta^{n-1}(\operatorname{inf}_{G/N}^G(\eta)) = \operatorname{inf}_{G/N}^G(\bar{\delta}^{n-1}(\eta))$이다. 이것으로 앞의 주장이 증명되었다.

(뒤의 주장) $1 \le i \le n - 1$이라 하자. $i = 1$이면 (1)에, $i \ge 2$이면 방금 보인 것을 $i$에 쓴 것에 의해 $\operatorname{inf}_{G/N}^G$는 단사이고 그 상은 $\operatorname{res}_N^G : H^i(G, A) \to H^i(N, A)$의 핵이다. $H^i(N, A) = \{0\}$이므로 상은 전체이다.

**(3)** [[group-order-annihilates-cohomology|유한군의 위수가 코호몰로지를 없앤다]]의 (3)을 유한군 $N$에 쓰면 $i \ge 1$인 모든 $i$에서 $H^i(N, A) = \{0\}$이다. (i)은 (1)에서 나온다. $N$이 유한군이므로 지표가 유한한 것과 $G$가 유한군인 것은 같다. (ii)는 (2)의 뒤의 주장을 $n + 1$과 $i = n$에 쓴 것이다.
:::

## 예시와 반례

:::example[자명한 계수의 1차]
$A$가 자명한 $G$-가군이면 (1)은 준동형에 관한 말입니다. 준동형 $G \to A$ 가운데 $N$에서 $0$인 것은 정확히 $G/N$을 거치는 것이고, 준동형 $\psi : N \to A$가 $G$로 늘어나려면 모든 $g \in G$, $x \in N$에서 $\psi(gxg^{-1}) = \psi(x)$여야 합니다.
:::

:::counterexample[오른쪽 끝은 전사가 아닐 수 있다]
$G = \mathbb{Z}_4$, $N = \{[0], [2]\}$이고 $A = \mathbb{Z}_2$가 자명한 가군이라 합시다. $G$가 아벨군이므로 $H^1(N, A)^{G/N} = H^1(N, A)$이고, 여기에는 $[2]$를 $[1]$로 보내는 준동형의 류가 있습니다. 그러나 준동형 $\psi : \mathbb{Z}_4 \to \mathbb{Z}_2$에서는 $\psi([2]) = 2 \cdot \psi([1]) = [0]$이므로 제한은 언제나 $0$입니다.
:::

:::counterexample[낮은 차수의 조건 없이는 2차의 팽창이 단사가 아니다]
앞의 $G$, $N$, $A$에서 $H^1(N, A) \ne \{0\}$이므로 (2)의 가정이 $n = 2$에서 성립하지 않습니다. 제한 사상과 팽창 사상의 반례 '제한도 팽창도 단사가 아닐 수 있다'에서 본 대로, $G$를 $G/N$의 $\mathbb{Z}_2$에 의한 확대로 본 것의 류는 $H^2(G/N, A)$의 $0$이 아닌 원소이고 팽창하면 $0$이 됩니다. 류가 $0$이 아닌 것은 [[second-cohomology-classifies-extensions|2차 코호몰로지와 확대의 분류]]의 (3)입니다.
:::

## 확인 질문

:::check[$N = \{e\}$와 $N = G$일 때 (1)은 무엇을 말하는가?]
$N = \{e\}$이면 $H^1(N, A) = \{0\}$이고, (1)은 팽창 사상이 동형사상이라는 말입니다. 이때 $G \to G/N$이 동형사상이므로 새로운 것은 없습니다. $N = G$이면 $G/N$의 원소가 하나여서 왼쪽 군이 $\{0\}$이고 $\operatorname{res}_G^G$는 항등함수입니다.
:::

:::check[$|N|$과 $|A|$가 서로소인 유한군들이면 $H^n(G, A)$의 계산은 무엇으로 줄어드는가?]
$G$와 $A$가 유한하고 $\gcd(|N|, |A|) = 1$이면 $|N|$을 곱하는 함수가 $A$에서 전단사이므로, (3)에 의해 $n \ge 1$에서 $H^n(G, A) \cong H^n(G/N, A^N)$입니다. 더 작은 군과 더 작은 가군의 계산입니다.
:::
