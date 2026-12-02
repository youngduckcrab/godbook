---
title: 상태 변수에 대한 립시츠 조건
title_en: Lipschitz Condition in the State Variable
aliases: [상태 변수에 대하여 립시츠, 상태 변수에 대하여 국소 립시츠, 국소 립시츠 조건, Lipschitz in the state variable, locally Lipschitz in the state variable]
kind: definition
field: ordinary-differential-equations
msc: ["34A12", "26A16"]
level: undergrad
summary: "ℝ × ℝⁿ 의 부분집합 D 위의 함수 F : D → ℝⁿ 가 집합 E 위에서 상태 변수에 대하여 L-립시츠라는 것을 같은 시각의 두 점에서 ‖F(t, x) − F(t, y)‖ ≤ L‖x − y‖ 인 것으로 정하고, 국소 립시츠를 D 의 모든 콤팩트 부분집합 위에서 립시츠인 것으로 정한다. n = 1 에서 둘째 변수에 대한 립시츠 조건과 같다는 것, D 가 열려 있으면 점마다 닫힌 공 위에서 립시츠라는 것, F 가 연속이면 점마다의 조건으로 국소 립시츠가 된다는 것, 고계 방정식을 바꾼 연립과 아핀 꼴의 함수에 대한 상수를 진술한다."
requires: [set, subset, function, family-of-sets, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-function-space, standard-basis, norm-in-inner-product-space, triangle-inequality-for-norm, metric-space, metric-space-examples, open-ball, open-set-in-metric-space, open-ball-is-open, topology-examples, metric-subspace-topology, max-metric-and-product-topology, continuous-map, compact-space, closed-interval-is-compact, product-of-compact-spaces, extreme-value-theorem-for-compact-spaces, lebesgue-number-lemma, lipschitz-map, euclidean-metric-on-rn, rn-identifications-and-concatenation, linear-map, operator-norm, continuous-function-on-a-rectangle, system-of-first-order-equations, higher-order-equation-as-system]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "1.2절 Classification of differential equations, 연습문제 1.3 (p.8); 1.5절 Qualitative analysis of first-order equations, 식 (1.69) (p.27); 2.2절 The basic existence and uniqueness result, 식 (2.18)과 Theorem 2.2 (pp.37–38), 연습문제 2.5 (pp.38–39); 2.3절 Some extensions, 식 (2.31) 뒤 문단과 Corollary 2.6, 그 증명 뒤 문단 (p.41)"
    checked: original
    note: "국소 립시츠의 정의는 출처 (1.69)(p.27)와 (2.18)(p.37)의 'locally Lipschitz continuous in the second argument, uniformly with respect to the first' 와 같은 조건이다. 출처는 정의역의 모든 콤팩트 집합 V 에서 몫 |f(t, x) − f(t, y)|/|x − y| 의 상한 L 이 유한하다고 적고, 이 항목은 부등식을 만족하는 L 이 있다는 꼴로 적는다. 출처의 정의역은 ℝ^{n+1} 의 열린 부분집합 U 이고, 이 항목은 곱집합 ℝ × ℝⁿ 의 부분집합 D 로 두며 정의에서 D 가 열려 있다는 것을 요구하지 않는다. 출처는 (1.69) 뒤(p.27)에서 x 에 대한 편도함수가 연속이면 평균값 정리로 이 조건이 성립한다고 적고, 연습문제 2.5(pp.38–39)에서 C¹ 함수가 이 조건을 만족함을 보이라고 한다. 이 항목은 그 판정을 진술하지 않는다. 이 항목의 (5)는 이 정의와 점마다 근방을 잡는 꼴의 관계를 진술하고 증명한다. 예시 '시각에 비례해 도는 평면의 속도장'의 F 는 출처 1.2절 연습문제 1.3 (v)(p.8)의 ẋ = −y, ẏ = x 와 같은 꼴의 회전 속도장에 시각 t 를 곱한 것이다. (3)의 상태 변수에 대한 전역 립시츠 조건은 출처 (2.31) 뒤 문단(p.41)의 'global Lipschitz constant' 와 같은 조건이고, 바로 뒤의 Corollary 2.6 의 (2.32)는 상수 대신 t 마다의 상한 L(t) 를 쓴다. (7)의 아핀 꼴은 출처가 Corollary 2.6 의 증명 뒤(p.41)에서 이 따름정리가 적용되는 예로 드는 선형 방정식 f(t, x) = A(t)x + b(t) 와 같은 꼴이다."
  - ref: lebl-basic-analysis
    loc: "6.3.2절 The theorem, Theorem 6.3.2 (p.247)"
    checked: original
    note: "출처 Theorem 6.3.2(p.247)의 가정 'Lipschitz in the second variable' 은 이 사이트의 continuous-function-on-a-rectangle (5)의 조건이고, 이 항목의 (2)가 그것과 n = 1 의 상태 변수에 대한 립시츠 조건이 같다는 것을 보인다."
  - ref: lebl-diffyqs
    loc: "1.2절 Theorem 1.2.1 (p.30); 3.1.5소절 Theorem 3.1.1 (p.125)"
    checked: original
    note: "출처의 존재와 유일성 정리 Theorem 1.2.1(p.30)과 Theorem 3.1.1(p.125)은 립시츠 조건 대신 '∂F_j/∂x_k 가 있고 연속'이라는 가정을 쓴다. 출처 텍스트에서 'Lipschitz' 를 찾으면 0건이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인((5)(ii) 증명이 선택 없이 되는지 통독). 자기 검토에서 거짓 문장 1건, 위치 1건, 출처 주장 6건, 이름 겹침 5건, 흐리던 설명 문장 10건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고, $\mathbb{R}^n$의 노름 $\lVert \cdot \rVert$와 곱집합 $\mathbb{R} \times \mathbb{R}^n$ 위의 최대 거리 $d$, 그 부분집합의 부분공간 거리와 거리위상은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 것이다. 열린 공 $B(p, r)$, 닫힌 공 $C(p, r)$와 부분공간의 공은 [[open-ball]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이며, 콤팩트 부분집합은 [[compact-space]]의 것이다. $L$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 것이다. 아래에서 $D \subseteq \mathbb{R} \times \mathbb{R}^n$이고 $F : D \to \mathbb{R}^n$는 함수이다.

**상태 변수에 대한 립시츠 조건.** $E \subseteq D$이고 $L$이 실수라 하자. $F$가 **$E$ 위에서 상태 변수에 대하여 $L$-립시츠**($L$-Lipschitz in the state variable on $E$)라는 것은 정확히 $0 \le L$이고, $E$의 원소인 같은 시각의 두 점 $(t, x)$, $(t, y)$마다
$$
\lVert F(t, x) - F(t, y) \rVert \le L \lVert x - y \rVert
$$
일 때이다. $E = D$이면 "$E$ 위에서"를 뺀다. $F$가 **$E$ 위에서 상태 변수에 대하여 립시츠**라는 것은 정확히 $F$가 $E$ 위에서 상태 변수에 대하여 $L$-립시츠인 실수 $L$이 있을 때이다. 이 정의는 $F$의 연속을 요구하지 않고, 시각이 다른 두 점은 견주지 않는다. 값이 실수인 함수 $H : D \to \mathbb{R}$에 대해서도 노름 $\lVert F(t, x) - F(t, y) \rVert$ 대신 절댓값 $|H(t, x) - H(t, y)|$로 같은 낱말을 쓴다.

**국소 립시츠.** $F$가 **상태 변수에 대하여 국소 립시츠**(locally Lipschitz in the state variable)라는 것은 정확히 $D$의 모든 콤팩트 부분집합 $K$에서 $F$가 $K$ 위에서 상태 변수에 대하여 립시츠일 때이다. 립시츠 상수는 $K$마다 달라도 된다. 값이 실수인 함수에 대해서도 같은 낱말을 쓴다.

다음이 성립한다.

1. (상수와 집합 바꾸기) $F$가 $E$ 위에서 상태 변수에 대하여 $L$-립시츠라 하자. $L \le L'$이면 $F$는 $E$ 위에서 상태 변수에 대하여 $L'$-립시츠이다. $E' \subseteq E$이면 $F$는 $E'$ 위에서 상태 변수에 대하여 $L$-립시츠이다. 또 $0 \le L$인 실수 $L$에 대하여 $F$가 $E$ 위에서 상태 변수에 대하여 $L$-립시츠인 것은 정확히, 모든 실수 $t$에서 $E_t = \{x \in \mathbb{R}^n : (t, x) \in E\}$에 $\mathbb{R}^n$의 부분공간 거리를 줄 때 $x$를 $F(t, x)$로 보내는 사상 $E_t \to \mathbb{R}^n$이 $L$-립시츠일 때이다.
2. ($n = 1$과 둘째 변수에 대한 립시츠 조건) $I$, $J$가 구간이고 $F : I \times J \to \mathbb{R}$가 연속이며, $\check{D}$와 $\check{F}$가 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 (4)의 것이라 하자. 실수 $L$에 대하여, $F$가 [[continuous-function-on-a-rectangle|닫힌 직사각형 위의 연속함수]]의 (5)의 뜻으로 둘째 변수에 대하여 $L$-립시츠인 것은 정확히 $\check{F}$가 상태 변수에 대하여 $L$-립시츠일 때이다.
3. (전역이면 국소) $F$가 상태 변수에 대하여 립시츠이면 상태 변수에 대하여 국소 립시츠이다.
4. (작은 정의역) $F$가 상태 변수에 대하여 국소 립시츠이고 $D_1 \subseteq D$이면 $F|_{D_1}$도 상태 변수에 대하여 국소 립시츠이다.
5. (점마다의 꼴)
   - (i) $D$가 $(\mathbb{R} \times \mathbb{R}^n, d)$에서 열린집합이고 $F$가 상태 변수에 대하여 국소 립시츠라 하자. 그러면 $D$의 모든 점 $p = (t_0, x_0)$에 대하여 양수 $r$가 있어, 닫힌 공 $C(p, r)$는 $D$의 콤팩트 부분집합이고 $F$는 $C(p, r)$ 위에서 상태 변수에 대하여 립시츠이다. 이 닫힌 공은 $[t_0 - r, t_0 + r] \times C(x_0, r)$이고, $B(p, r) \subseteq C(p, r)$이다.
   - (ii) $F$가 연속이고, $D$의 모든 점 $p$에 대하여 양수 $r$와 실수 $L$이 있어 $F$가 $D \cap B(p, r)$ 위에서 상태 변수에 대하여 $L$-립시츠라 하자. 그러면 $F$는 상태 변수에 대하여 국소 립시츠이다.
6. (고계 방정식을 바꾼 연립) $H : D \to \mathbb{R}$이고 $F_H$가 [[higher-order-equation-as-system|고계 방정식을 연립으로 바꾸기]]의 것이라 하자. $H$가 $E$ 위에서 상태 변수에 대하여 $L$-립시츠이면 $F_H$는 $E$ 위에서 상태 변수에 대하여 $(1 + L)$-립시츠이다. 따라서 $H$가 상태 변수에 대하여 국소 립시츠이면 $F_H$도 그렇다.
7. (아핀 꼴) $S \subseteq \mathbb{R}$이고 $A : S \to L(\mathbb{R}^n, \mathbb{R}^n)$, $b : S \to \mathbb{R}^n$가 함수이며, $D \subseteq S \times \mathbb{R}^n$이고 $D$의 모든 점에서 $F(t, x) = A(t)x + b(t)$라 하자. $E \subseteq D$이고 $0 \le K$인 실수 $K$가 $E$의 모든 점 $(t, x)$에서 $\lVert A(t) \rVert_{\mathrm{op}} \le K$를 만족하면, $F$는 $E$ 위에서 상태 변수에 대하여 $K$-립시츠이다. 여기서 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[operator-norm|연산자 노름]]이다.
:::

:::english
$n$ is a natural number, and the norm $\lVert \cdot \rVert$ of $\mathbb{R}^n$, the max metric $d$ on the product $\mathbb{R} \times \mathbb{R}^n$, and the subspace metrics and metric topologies of its subsets are those of the entry on systems of first-order differential equations. Open balls $B(p, r)$, closed balls $C(p, r)$ and balls of subspaces are those of the entry on open balls, open sets are those of the entry on open sets in metric spaces, and compact subsets are those of the entry on compact spaces. $L$-Lipschitz maps are those of the entry on Lipschitz maps between metric spaces. Throughout, $D \subseteq \mathbb{R} \times \mathbb{R}^n$ and $F : D \to \mathbb{R}^n$ is a function.

**The Lipschitz condition in the state variable.** Let $E \subseteq D$ and let $L$ be a real number. $F$ is **$L$-Lipschitz in the state variable on $E$** exactly when $0 \le L$ and for every two points $(t, x)$, $(t, y)$ of $E$ with the same time
$$
\lVert F(t, x) - F(t, y) \rVert \le L \lVert x - y \rVert.
$$
If $E = D$, the words "on $E$" are dropped. $F$ is **Lipschitz in the state variable on $E$** exactly when there is a real number $L$ for which $F$ is $L$-Lipschitz in the state variable on $E$. This definition does not require $F$ to be continuous, and two points with different times are not compared. For a real-valued function $H : D \to \mathbb{R}$ the same words are used with the absolute value $|H(t, x) - H(t, y)|$ in place of the norm $\lVert F(t, x) - F(t, y) \rVert$.

**Locally Lipschitz.** $F$ is **locally Lipschitz in the state variable** exactly when for every compact subset $K$ of $D$, $F$ is Lipschitz in the state variable on $K$. The Lipschitz constant may depend on $K$. The same words are used for real-valued functions.

The following hold.

1. (Changing the constant and the set) Let $F$ be $L$-Lipschitz in the state variable on $E$. If $L \le L'$, then $F$ is $L'$-Lipschitz in the state variable on $E$. If $E' \subseteq E$, then $F$ is $L$-Lipschitz in the state variable on $E'$. Moreover, for a real number $L$ with $0 \le L$, $F$ is $L$-Lipschitz in the state variable on $E$ exactly when, for every real number $t$, giving $E_t = \{x \in \mathbb{R}^n : (t, x) \in E\}$ the subspace metric of $\mathbb{R}^n$, the map $E_t \to \mathbb{R}^n$ sending $x$ to $F(t, x)$ is $L$-Lipschitz.
2. ($n = 1$ and the Lipschitz condition in the second variable) Let $I$, $J$ be intervals, let $F : I \times J \to \mathbb{R}$ be continuous, and let $\check{D}$ and $\check{F}$ be those of item (4) of the entry on systems of first-order differential equations. For a real number $L$, $F$ is $L$-Lipschitz in the second variable in the sense of item (5) of the entry on continuous functions on a closed rectangle exactly when $\check{F}$ is $L$-Lipschitz in the state variable.
3. (Global implies local) If $F$ is Lipschitz in the state variable, then $F$ is locally Lipschitz in the state variable.
4. (Smaller domains) If $F$ is locally Lipschitz in the state variable and $D_1 \subseteq D$, then $F|_{D_1}$ is also locally Lipschitz in the state variable.
5. (Pointwise forms)
   - (i) Let $D$ be an open set in $(\mathbb{R} \times \mathbb{R}^n, d)$ and let $F$ be locally Lipschitz in the state variable. Then for every point $p = (t_0, x_0)$ of $D$ there is a positive $r$ such that the closed ball $C(p, r)$ is a compact subset of $D$ and $F$ is Lipschitz in the state variable on $C(p, r)$. This closed ball is $[t_0 - r, t_0 + r] \times C(x_0, r)$, and $B(p, r) \subseteq C(p, r)$.
   - (ii) Let $F$ be continuous, and suppose that for every point $p$ of $D$ there are a positive $r$ and a real number $L$ such that $F$ is $L$-Lipschitz in the state variable on $D \cap B(p, r)$. Then $F$ is locally Lipschitz in the state variable.
6. (Systems from higher-order equations) Let $H : D \to \mathbb{R}$ and let $F_H$ be as in the entry on writing a higher-order equation as a first-order system. If $H$ is $L$-Lipschitz in the state variable on $E$, then $F_H$ is $(1 + L)$-Lipschitz in the state variable on $E$. Hence if $H$ is locally Lipschitz in the state variable, so is $F_H$.
7. (Affine form) Let $S \subseteq \mathbb{R}$, let $A : S \to L(\mathbb{R}^n, \mathbb{R}^n)$ and $b : S \to \mathbb{R}^n$ be functions, and suppose $D \subseteq S \times \mathbb{R}^n$ and $F(t, x) = A(t)x + b(t)$ at every point of $D$. If $E \subseteq D$ and a real number $K$ with $0 \le K$ satisfies $\lVert A(t) \rVert_{\mathrm{op}} \le K$ at every point $(t, x)$ of $E$, then $F$ is $K$-Lipschitz in the state variable on $E$. Here $\lVert \cdot \rVert_{\mathrm{op}}$ is the operator norm.
:::

## 직관

상태 변수에 대한 립시츠 조건은 "같은 시각에 상태가 조금 다르면 속도도 그 차이의 $L$배보다 더 다르지 않다"는 말입니다. 비유하면 같은 시각에 강물 위 두 지점의 물살을 견주는 것입니다. 정의의 "같은 시각의 두 점"이 "같은 시각에 견준다"에, 부등식이 "물살의 차이가 거리의 $L$배를 넘지 않는다"에 맞습니다. 시각이 다르면 견주지 않으므로, $F$가 시각에 따라 아무리 거칠게 바뀌어도 상태에 대해서만 고르면 이 조건은 성립할 수 있습니다. 첫째 확인 질문의 함수는 시각에 따라 바뀌지만 상태에는 의존하지 않는 예입니다.

국소 립시츠는 이 조건을 정의역 전체가 아니라 콤팩트 부분집합마다 요구합니다. 예컨대 $n = 1$에서 $\mathbb{R} \times \mathbb{R}^1$ 위의 $F(t, x) = x_1x_1e_1$은 $|x_1x_1 - y_1y_1| = |x_1 + y_1||x_1 - y_1|$이라 전체에서 하나의 $L$로 누를 수 없지만, 콤팩트 집합 위에서는 상태가 유계이므로 그 위에서 쓸 $L$이 있습니다. 콤팩트 집합으로 정의해 두면, 콤팩트 집합 하나 위에서는 점마다 근방을 따로 잡지 않고 상수 하나로 어림할 수 있습니다.

점마다 근방을 잡는 꼴과의 관계는 (5)입니다. 정의역이 열려 있으면 국소 립시츠에서 점마다의 꼴이 나옵니다. 거꾸로 점마다의 꼴에서 국소 립시츠로 가려면, 콤팩트 집합을 근방 유한 개로 덮어 상수의 최댓값을 잡고, 같은 근방에 함께 들지 않을 만큼 떨어진 두 점은 $F$의 크기로 누릅니다. 이 마지막 단계에서 $F$의 연속이 쓰입니다. 콤팩트 집합 위에서 $\lVert F \rVert$에 상한이 있어야 하기 때문입니다. 아래 반례는 연속이 아니면 이 단계가 깨질 수 있음을 보입니다.

## 성질의 증명

:::proof
"연립 (n)"은 [[system-of-first-order-equations|연립 1계 미분방정식과 그 해]]의 번호이다. $\mathbb{R} \times \mathbb{R}^n$의 같은 시각의 두 점에서는 $d((t, x), (t, y)) = \max\{0, \lVert x - y \rVert\} = \lVert x - y \rVert$이다([[norm-in-inner-product-space|노름]]의 (1)).

**(1).** 앞의 두 문장은 정의와 [[order-properties-of-reals|실수의 순서의 성질]]에서 바로 나온다(오른쪽에 $0 \le \lVert x - y \rVert$를 곱한다). 끝 문장: $E$의 같은 시각의 두 점 $(t, x)$, $(t, y)$는 정확히 $x, y \in E_t$인 것이고, $E_t$의 부분공간 거리는 $\lVert x - y \rVert$이므로 두 조건은 같은 부등식이다([[lipschitz-map|립시츠 사상]]의 정의).

**(2).** 연립 (4)의 증명에서처럼 $\mathbb{R}^1$의 모든 원소 $x$는 $x = x_1e_1$이고, $\check{D}$의 같은 시각의 두 점은 $t \in I$, $y, z \in J$로 $(t, ye_1)$, $(t, ze_1)$이라 쓸 수 있으며, 거꾸로 이런 두 점은 모두 $\check{D}$에 든다. [[rn-identifications-and-concatenation|ℝ 과 ℝ¹ 의 옮기기]]의 (2)에 의해
$$
\begin{aligned}
&\lVert \check{F}(t, ye_1) - \check{F}(t, ze_1) \rVert \\
&\quad = \lVert (F(t, y) - F(t, z))e_1 \rVert \\
&\quad = |F(t, y) - F(t, z)|
\end{aligned}
$$
이고 $\lVert ye_1 - ze_1 \rVert = |y - z|$이다. 그래서 두 조건은 모두 "$0 \le L$이고 모든 $t \in I$, $y, z \in J$에서 $|F(t, y) - F(t, z)| \le L|y - z|$"이다.

**(3).** $F$가 $L$-립시츠이면 (1)에 의해 $D$의 모든 부분집합, 특히 모든 콤팩트 부분집합 위에서 $L$-립시츠이다.

**(4).** $K$가 $D_1$의 콤팩트 부분집합이라 하자. $D_1$의 위상은 [[metric-subspace-topology]]의 (1)에 의해 $D$의 위상의 부분공간 위상이므로, [[compact-space]]의 (4)에 의해 $K$는 $D$의 콤팩트 부분집합이다. 가정에 의해 $F$는 $K$ 위에서 립시츠이고, $K$의 점에서 $F|_{D_1}$과 $F$의 값은 같다.

**(5)의 (i).** $D$가 열린집합이고 $p \in D$이므로 [[open-set-in-metric-space]]의 정의에 의해 $B(p, \rho) \subseteq D$인 양수 $\rho$가 있다. $r = \rho/2$로 두면 $0 < r < \rho$이고 [[open-ball]]의 (2)에 의해 $C(p, r) \subseteq B(p, \rho) \subseteq D$이다. 연립 (5)를 $a = b = r$에 쓰면 $C(p, r) = [t_0 - r, t_0 + r] \times C(x_0, r)$이고 이것은 $D$의 콤팩트 부분집합이므로, 국소 립시츠의 정의에 의해 $F$는 그 위에서 상태 변수에 대하여 립시츠이다. 끝으로 open-ball의 (1)에 의해 $B(p, r) \subseteq C(p, r)$이다.

**(5)의 (ii).** $K$를 $D$의 콤팩트 부분집합이라 하자. $K = \emptyset$이면 $F$는 $K$ 위에서 $0$-립시츠이다(견줄 두 점이 없다). 이제 $K \ne \emptyset$이라 하고, $D$의 공은 $B_D(q, s) = D \cap B(q, s)$로 쓴다(open-ball의 (7)). [[open-ball-is-open|열린 공은 열린집합이다]]의 (1)에 의해 $D$의 열린 공은 $D$의 열린집합이다.

*1단계: 덮개와 르베그 수.* [[family-of-sets|집합족]]의 조건으로 정한 집합족 $\mathcal{U}$를 "$D$의 열린집합 $U$ 가운데 $F$가 $U$ 위에서 상태 변수에 대하여 립시츠인 것 전체"로 두자. $q \in K$이면 가정에 의해 $F$가 $B_D(q, r)$ 위에서 립시츠인 양수 $r$가 있으므로 $q \in B_D(q, r) \in \mathcal{U}$이다. 따라서 $K \subseteq \bigcup \mathcal{U}$이고, [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)을 거리공간 $D$에 쓰면 양수 $\delta$가 있어 $K$의 모든 점 $q$에 대하여 $B_D(q, \delta) \subseteq U$인 $U \in \mathcal{U}$가 있다.

*2단계: 가까운 두 점에 대한 조건.* $D$의 부분집합 $S$에 대한 조건 $P(S)$를 "$0 \le L$인 실수 $L$이 있어, $(t, x) \in S$이고 $(t, y) \in K$이며 $\lVert x - y \rVert < \delta/2$이면 $\lVert F(t, x) - F(t, y) \rVert \le L\lVert x - y \rVert$이다"로 두고, $\mathcal{K} = \{S \subseteq D : P(S)\}$라 하자. $P(\emptyset)$은 $L = 0$으로 성립한다. $P(S)$가 $L_S$로, $P(T)$가 $L_T$로 성립하면 $L = \max\{L_S, L_T\}$로 $P(S \cup T)$가 성립하고, $P(S)$가 성립하면 $S$의 부분집합에서도 같은 $L$로 성립한다. 따라서 $\mathcal{K}$는 [[compact-space]]의 (1)의 가정을 만족한다.

*3단계: 반지름 $\delta/2$인 공은 $\mathcal{K}$에 든다.* $q \in K$라 하고 1단계에서 $B_D(q, \delta) \subseteq U$인 $U \in \mathcal{U}$를, $F$가 $U$ 위에서 $L_U$-립시츠인 실수 $L_U$를 잡자. $(t, x) \in B_D(q, \delta/2)$이고 $(t, y) \in K$이며 $\lVert x - y \rVert < \delta/2$이면, 거리의 삼각부등식에 의해
$$
\begin{aligned}
&d((t, y), q) \\
&\quad \le d((t, y), (t, x)) \\
&\qquad + d((t, x), q) \\
&\quad < \tfrac{\delta}{2} + \tfrac{\delta}{2} = \delta
\end{aligned}
$$
이므로 두 점이 모두 $B_D(q, \delta) \subseteq U$에 들고, $\lVert F(t, x) - F(t, y) \rVert \le L_U \lVert x - y \rVert$이다. 따라서 $B_D(q, \delta/2) \in \mathcal{K}$이다.

*4단계: $K$ 전체.* 식으로 정한 집합족 $\mathcal{V} = \{B_D(q, \delta/2) : q \in K\}$는 $D$의 열린집합들의 집합족이고 $K \subseteq \bigcup \mathcal{V}$이다. $K$가 $D$의 콤팩트 부분집합이므로 compact-space의 (3)에 의해 $K \subseteq \bigcup \mathcal{F}$인 $\mathcal{V}$의 유한 부분족 $\mathcal{F}$가 있다. 3단계에 의해 $\mathcal{F} \subseteq \mathcal{K}$이므로 compact-space의 (1)의 (i)에 의해 $\bigcup \mathcal{F} \in \mathcal{K}$이고, 2단계에 의해 그 부분집합 $K$도 $\mathcal{K}$에 든다. $P(K)$의 상수를 $L_0$이라 하자.

*5단계: 떨어진 두 점.* $F$가 연속이므로 연립 (5)에 의해 모든 $q \in K$에서 $\lVert F(q) \rVert \le M$인 실수 $M \ge 0$이 있다. $L = \max\{L_0, 4M\delta^{-1}\}$로 두면 $0 \le L$이다. $K$의 같은 시각의 두 점 $(t, x)$, $(t, y)$를 잡자. $\lVert x - y \rVert < \delta/2$이면 $P(K)$에 의해 $\lVert F(t, x) - F(t, y) \rVert \le L_0\lVert x - y \rVert \le L\lVert x - y \rVert$이다. $\delta/2 \le \lVert x - y \rVert$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해
$$
\begin{aligned}
&\lVert F(t, x) - F(t, y) \rVert \le 2M \\
&\quad = 4M\delta^{-1} \cdot \tfrac{\delta}{2} \le L\lVert x - y \rVert
\end{aligned}
$$
이다. 따라서 $F$는 $K$ 위에서 상태 변수에 대하여 $L$-립시츠이다.

**(6).** $n = 1$이면 $F_H(t, x) = H(t, x)e_1$이므로 노름의 (3)과 $\lVert e_1 \rVert = 1$에 의해 $\lVert F_H(t, x) - F_H(t, y) \rVert = |H(t, x) - H(t, y)| \le L\lVert x - y \rVert \le (1 + L)\lVert x - y \rVert$이다. $n \ge 2$라 하자. $z \in \mathbb{R}^n$에 대하여 $k \in \{1, \dots, n - 1\}$에서의 값이 $z_{k+1}$이고 $n$에서의 값이 $0$인 원소를 $\tau z$로 쓰면 $F_H(t, x) = \tau x + H(t, x)e_n$이고, $\tau x - \tau y = \tau(x - y)$이다([[real-function-space|실숫값 함수의 공간]]의 성분마다의 계산). $j \in \{1, \dots, n - 1\}$에서의 값이 $z_{j+1}$인 $\mathbb{R}^{n-1}$의 원소를 $z'$이라 하면, [[rn-identifications-and-concatenation|ℝ 과 ℝ¹ 의 옮기기]]의 (4)의 이어 붙인 벡터로 $z = (z_1e_1) \frown z'$이고 $\tau z = z' \frown 0_{\mathbb{R}^1}$이다. 같은 항목의 (4)의 (iii)과 (2)에 의해 $\lVert z \rVert^2 = z_1z_1 + \lVert z' \rVert^2$이고 $\lVert \tau z \rVert^2 = \lVert z' \rVert^2$이므로, $\lVert \tau z \rVert^2 \le \lVert z \rVert^2$이고 노름의 (2)에 의해 $\lVert \tau z \rVert \le \lVert z \rVert$이다. 그러므로 $E$의 같은 시각의 두 점에서 노름의 삼각부등식과 (3)에 의해
$$
\begin{aligned}
&\lVert F_H(t, x) - F_H(t, y) \rVert \\
&\quad \le \lVert \tau(x - y) \rVert \\
&\qquad + |H(t, x) - H(t, y)| \\
&\quad \le (1 + L)\lVert x - y \rVert
\end{aligned}
$$
이다. 끝 문장: $K$가 $D$의 콤팩트 부분집합이면 $H$가 $K$ 위에서 $L$-립시츠인 $L$이 있고, 앞에서 보인 것에 의해 $F_H$는 $K$ 위에서 $(1 + L)$-립시츠이다.

**(7).** $E$의 같은 시각의 두 점 $(t, x)$, $(t, y)$에서 [[linear-map|선형사상]]의 성질에 의해 $F(t, x) - F(t, y) = A(t)x - A(t)y = A(t)(x - y)$이고, [[operator-norm|연산자 노름]]의 (2)에 의해 $\lVert A(t)(x - y) \rVert \le \lVert A(t) \rVert_{\mathrm{op}}\lVert x - y \rVert \le K\lVert x - y \rVert$이다. $0 \le K$는 가정이다. $\blacksquare$
:::

## 예시와 반례

:::example[시각에 비례해 도는 평면의 속도장]
$n = 2$이고 $A_0 \in L(\mathbb{R}^2, \mathbb{R}^2)$를 $A_0(z) = (z_2, -z_1)$로 둡시다. [[norm-in-inner-product-space|노름]]의 (8)에 의해 $\lVert A_0z \rVert^2 = z_2z_2 + z_1z_1 = \lVert z \rVert^2$이므로 노름의 (3)으로 $\lVert tA_0z \rVert = |t|\lVert z \rVert$이고, [[operator-norm|연산자 노름]]의 (2)의 둘째 문장에 의해 $\lVert tA_0 \rVert_{\mathrm{op}} \le |t|$입니다. $F(t, x) = tA_0(x) = (tx_2, -tx_1)$은 (7)의 꼴($A(t) = tA_0$, $b(t) = 0$)입니다.

$D = [-2, 2] \times \mathbb{R}^2$이면 $D$의 모든 점에서 $\lVert A(t) \rVert_{\mathrm{op}} \le |t| \le 2$이므로 (7)에 의해 $F$는 상태 변수에 대하여 $2$-립시츠입니다. $D = \mathbb{R} \times \mathbb{R}^2$로 넓히면 상태 변수에 대하여 립시츠가 아닙니다. $0 \le L$인 어떤 $L$에 대해서도 $t = L + 1$, $x = e_1$, $y = 0_{\mathbb{R}^2}$에서 $\lVert F(t, x) - F(t, y) \rVert = \lVert (0, -t) \rVert = L + 1 > L\lVert x - y \rVert$이기 때문입니다. 그래도 국소 립시츠입니다. $K$가 공집합이 아닌 콤팩트 부분집합이라 합시다. $(t, x)$를 $|t|$로 보내는 함수는 사영([[lipschitz-map|립시츠 사상]]의 (6)의 (iv))과 $0$까지의 거리(같은 항목의 (6)의 (iii))의 합성이라 같은 항목의 (4)와 (3)에 의해 연속이고, [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 최대·최소 정리]]의 (2)에 의해 $K$ 위에서 최댓값 $L_K \ge 0$을 갖습니다. (7)에 의해 $F$는 $K$ 위에서 상태 변수에 대하여 $L_K$-립시츠입니다. $K = \emptyset$이면 $0$-립시츠입니다.
:::

:::counterexample[점마다는 립시츠이지만 국소 립시츠가 아닌 불연속 함수]
$n = 1$이고 $D = [0, 1] \times \{0_{\mathbb{R}^1}, e_1\}$이라 합시다. $F : D \to \mathbb{R}^1$를 $F(t, 0_{\mathbb{R}^1}) = 0_{\mathbb{R}^1}$, $F(0, e_1) = 0_{\mathbb{R}^1}$, $0 < t \le 1$이면 $F(t, e_1) = t^{-1}e_1$로 둡니다.

점마다의 조건은 성립합니다. $p \in D$이고 $r = \tfrac{1}{2}$이라 합시다. $D \cap B(p, r)$의 같은 시각의 두 점 $(t, x)$, $(t, y)$는 거리의 삼각부등식에 의해 $\lVert x - y \rVert < \tfrac{1}{2} + \tfrac{1}{2} = 1$인데, $x \ne y$이면 $\lVert x - y \rVert = \lVert e_1 \rVert = 1$이므로 $x = y$입니다. 그래서 $F$는 $D \cap B(p, r)$ 위에서 $0$-립시츠입니다.

그러나 국소 립시츠가 아닙니다. $[0, 1]$은 콤팩트이고([[closed-interval-is-compact|닫힌구간의 콤팩트성]]의 (1)) 두 점 집합은 유한집합이라 콤팩트이므로([[compact-space]]의 (8)의 (ii)), [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)과 [[product-of-compact-spaces|콤팩트 공간의 곱]]의 (4)에 의해 $D$는 $\mathbb{R} \times \mathbb{R}^1$의 콤팩트 부분집합이고, [[compact-space]]의 (4)에 의해 $K = D$는 $D$의 콤팩트 부분집합입니다. 어떤 $L \ge 0$을 잡아도 $t = (L + 1)^{-1}$에서 $\lVert F(t, e_1) - F(t, 0_{\mathbb{R}^1}) \rVert = L + 1 > L = L\lVert e_1 - 0_{\mathbb{R}^1} \rVert$입니다. 그러므로 (5)의 (ii)에 의해 이 $F$는 연속일 수 없고(실제로 $(0, e_1)$ 가까이에서 값이 한없이 커집니다), 이 예는 (5)의 (ii)에서 연속의 가정을 뺄 수 없음을 보입니다.
:::

## 확인 질문

:::check[$D = \mathbb{R} \times \mathbb{R}^2$에서 $F(t, x) = (t, 0)$은 상태 변수에 대하여 몇-립시츠인가?]
$0$-립시츠입니다. 같은 시각의 두 점에서 $F(t, x) - F(t, y) = (t, 0) - (t, 0) = 0_{\mathbb{R}^2}$이기 때문입니다. $F$는 시각에 따라 바뀌지만, 정의는 같은 시각의 두 점만 견줍니다.
:::

:::check[$I = J = \mathbb{R}$이고 $F(x, y) = 3y - x$일 때, $\check{F}$는 상태 변수에 대하여 몇-립시츠인가?]
$|F(x, y) - F(x, z)| = |3y - 3z| = 3|y - z|$이므로 $F$는 둘째 변수에 대하여 $3$-립시츠이고, (2)에 의해 $\check{F}(t, x) = (3x_1 - t)e_1$은 상태 변수에 대하여 $3$-립시츠입니다. $y \ne z$인 점에서 등호가 성립하므로 $3$보다 작은 상수로는 안 됩니다.
:::
