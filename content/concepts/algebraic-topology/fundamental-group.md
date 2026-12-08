---
title: 기본군
title_en: Fundamental Group
aliases: [밑점, 닫힌 연속 경로, π₁, fundamental group, base point, loop, based loop]
kind: definition
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 위상공간 X 의 점 x₀ 에서 출발해 x₀ 로 돌아오는 연속 경로의 경로류 전체를 π₁(X, x₀) 이라 하고, 경로류의 곱으로 군이 된다는 것을 보인다. 항등원은 x₀ 의 상수 연속 경로의 경로류이고 [γ] 의 역원은 [γ⁻] 이다.
requires: [set, subset, power-set, function, binary-operation, group, interval, topological-space, continuous-map, continuous-path, path-homotopy, homotopy-is-an-equivalence-relation, groupoid-laws-for-paths, maps-into-a-product, circle-from-interval]
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, loop 의 정의 (content/homotopy.tex:150), Definition (152–154), 군의 Definition (157–165), Proposition 과 증명 (181–186), Example fundemental-group-euclidean (188–195)"
    checked: original
    note: "정의는 출처 Definition(homotopy.tex:152–154)의 '$\\pi_1(X,x)$ is the set of all path homotopy classes of loops based at $x$' 와 같다. 출처는 x 에서 x 로 가는 연속 경로를 loop based at x 라 부르고(150), 이 항목은 '$x_0$ 에서의 닫힌 연속 경로' 라 부른다. 출처는 류의 곱을 ⋆ 로 쓰고, 이 항목은 [γ][δ] 로 쓴다. (2)는 출처 Proposition(181–186)과 같고, 출처 증명은 Theorem concatenation-homotopy 에서 '곧바로 따른다' 고만 한다. 이 항목은 그 정리에 해당하는 경로류의 곱과 군양 법칙의 (2)–(5)를 하나씩 인용한다. 출처의 군의 정의(157–165)는 역원을 주는 전단사를 자료로 포함한다. 출처의 Example fundemental-group-euclidean(188–195)은 ℝⁿ 에서 π₁ 이 원소 하나인 군이라고 하고, 이 항목의 예시 '실수 위의 기본군' 은 그 n = 1 경우이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 1.4 와 그 뒤 문단 (cc.tex:360–379, p. 3), Example 1.9 (cc.tex:445–451, p. 3)"
    checked: original
    note: "출처 Definition 1.4 는 기본군을 기본군양 π(X) 의 x₀ 에서 x₀ 로 가는 경로류의 집합 π(X)(x₀, x₀) 으로 정의하고, 뒤 문단에서 경로의 곱이 π₁(X, x₀) × π₁(X, x₀) → π₁(X, x₀) 인 곱을 준다고 적는다. 출처는 기본군양을 'fundamental groupid' 라고 적는다. 이 항목은 기본군양에 이름을 두지 않는다. 출처 Example 1.9 는 ℝⁿ 의 기본군이 원소 하나인 군임을 ℝⁿ 이 {0} 으로 변형 수축된다는 것으로 보인다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 경로류의 곱 $[\gamma][\delta]$는 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 것이다. 멱집합 $\mathscr{P}$는 [[power-set]]의 것이고, 군, 항등원, 역원은 [[group|군]]의 것이다. 아래에서 $X$는 위상공간이고 $x_0 \in X$이다.

**닫힌 연속 경로와 밑점.** $x_0$에서 $x_0$로 가는 $X$의 연속 경로, 곧 $\gamma(0) = \gamma(1) = x_0$인 연속 경로 $\gamma : [0, 1] \to X$를 **$x_0$에서의 닫힌 연속 경로**(loop based at $x_0$)라 한다.

**기본군.** 조건으로 정한 집합
$$
\begin{aligned}
&\pi_1(X, x_0) \\
&= \{a \in \mathscr{P}(\mathscr{P}([0, 1] \times X)) : \\
&\quad a = [\gamma] \text{인 } x_0 \text{에서의} \\
&\quad \text{닫힌 연속 경로 } \gamma \text{가 있다}\}
\end{aligned}
$$
을 $X$의 **$x_0$에서의 기본군**(fundamental group)이라 하고, $x_0$을 그 **밑점**(base point)이라 한다. 곧 $\pi_1(X, x_0)$은 $x_0$에서의 닫힌 연속 경로의 경로류 전체의 집합이다. 이 집합의 두 원소 $a$, $b$의 곱 $ab$는 경로류의 곱이다. 곧 $a = [\gamma]$, $b = [\delta]$이면 $ab = [\gamma][\delta]$이다.

**기호에 관하여.** $\pi_1$은 [[maps-into-a-product|곱공간으로 가는 사상]]의 사영 $\pi_1 : X_1 \times X_2 \to X_1$과 같은 글자이다. 이 사이트에서 $\pi_1(X, x_0)$처럼 공간과 점을 괄호 안에 함께 적은 것은 늘 기본군이다.

다음이 성립한다.

1. (원소) $a \in \pi_1(X, x_0)$이면 $a$는 공집합이 아니고, $a$의 원소는 모두 $x_0$에서의 닫힌 연속 경로이며, $a$의 모든 원소 $\gamma$에 대하여 $a = [\gamma]$이다. $x_0$에서의 두 닫힌 연속 경로 $\gamma$, $\delta$에 대하여 $[\gamma] = [\delta]$인 것은 정확히 $\gamma$가 $\delta$와 경로 호모토픽일 때이다.
2. (곱은 이항연산이다) $a, b \in \pi_1(X, x_0)$이면 곱 $ab$는 정의되고, 대표 $\gamma \in a$, $\delta \in b$를 어떻게 골라도 $ab = [\gamma \ast \delta]$이며, $ab \in \pi_1(X, x_0)$이다. 따라서 $(a, b)$를 $ab$로 보내는 함수 $\pi_1(X, x_0) \times \pi_1(X, x_0) \to \pi_1(X, x_0)$은 $\pi_1(X, x_0)$ 위의 [[binary-operation|이항연산]]이다.
3. (군이다) 이 이항연산으로 $\pi_1(X, x_0)$은 군이다. 그 항등원은 $x_0$의 상수 연속 경로 $c$의 경로류 $[c]$이고, $x_0$에서의 닫힌 연속 경로 $\gamma$에 대하여 $[\gamma]$의 역원은 $[\gamma^-]$이다. 곧 $[\gamma]^{-1} = [\gamma^-]$이다.
4. (원소가 하나뿐인 경우) $\pi_1(X, x_0)$의 원소가 하나뿐인 것은 정확히 $x_0$에서의 닫힌 연속 경로가 모두 $x_0$의 상수 연속 경로와 경로 호모토픽일 때이다. 그때 $\pi_1(X, x_0) = \{[c]\}$이다.
:::

:::english
Paths (continuous paths), constant paths, the reverse path $\gamma^-$ and the concatenation $\gamma \ast \delta$ are as in the entry on paths in a topological space, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies, and the product $[\gamma][\delta]$ of path classes as in the entry on products of path classes and the groupoid laws. Groups, identities and inverses are as in the entry on groups. Let $X$ be a topological space and $x_0 \in X$.

**Loops and base points.** A path $\gamma : [0, 1] \to X$ from $x_0$ to $x_0$, i.e. one with $\gamma(0) = \gamma(1) = x_0$, is called a **loop based at $x_0$**.

**Fundamental group.** The set
$$
\begin{aligned}
&\pi_1(X, x_0) \\
&= \{a \in \mathscr{P}(\mathscr{P}([0, 1] \times X)) : \\
&\quad a = [\gamma] \text{ for some loop} \\
&\quad \gamma \text{ based at } x_0\}
\end{aligned}
$$
is called the **fundamental group** of $X$ at $x_0$, and $x_0$ is called its **base point**. Thus $\pi_1(X, x_0)$ is the set of path classes of loops based at $x_0$. The product $ab$ of two of its elements is the product of path classes: if $a = [\gamma]$ and $b = [\delta]$, then $ab = [\gamma][\delta]$.

**On the symbol.** The letter $\pi_1$ is also used for the projection $\pi_1 : X_1 \times X_2 \to X_1$ in the entry on maps into a product. On this site, $\pi_1(X, x_0)$ with a space and a point in parentheses always denotes the fundamental group.

The following hold.

1. (Elements) If $a \in \pi_1(X, x_0)$, then $a$ is nonempty, every element of $a$ is a loop based at $x_0$, and $a = [\gamma]$ for every element $\gamma$ of $a$. For loops $\gamma$, $\delta$ based at $x_0$, $[\gamma] = [\delta]$ exactly when $\gamma$ is path homotopic to $\delta$.
2. (The product is a binary operation) If $a, b \in \pi_1(X, x_0)$, then $ab$ is defined, $ab = [\gamma \ast \delta]$ for any choice of representatives $\gamma \in a$, $\delta \in b$, and $ab \in \pi_1(X, x_0)$. Hence the function $\pi_1(X, x_0) \times \pi_1(X, x_0) \to \pi_1(X, x_0)$ sending $(a, b)$ to $ab$ is a binary operation on $\pi_1(X, x_0)$.
3. (It is a group) With this operation $\pi_1(X, x_0)$ is a group. Its identity is the path class $[c]$ of the constant path $c$ at $x_0$, and for a loop $\gamma$ based at $x_0$ the inverse of $[\gamma]$ is $[\gamma^-]$; that is, $[\gamma]^{-1} = [\gamma^-]$.
4. (The case of one element) $\pi_1(X, x_0)$ has exactly one element exactly when every loop based at $x_0$ is path homotopic to the constant path at $x_0$. In that case $\pi_1(X, x_0) = \{[c]\}$.
:::

## 직관

연속 경로를 끝점이 맞을 때만 이을 수 있다는 것이 경로류의 곱의 걸림돌이었습니다. 시작점과 끝점이 모두 같은 한 점 $x_0$인 연속 경로만 모으면 이 걸림돌이 사라집니다. 어느 두 닫힌 연속 경로든 앞의 것의 끝점과 뒤의 것의 시작점이 $x_0$으로 같으므로 언제나 이을 수 있고, 이은 것도 다시 $x_0$에서의 닫힌 연속 경로입니다. 그래서 경로류의 곱이 이 모임 안에서 늘 정의되는 연산이 됩니다.

[[groupoid-laws-for-paths|군양 법칙]]은 경로류의 곱이 결합 법칙을 만족하고 상수 연속 경로의 경로류가 항등원처럼, $[\gamma^-]$가 역원처럼 움직인다는 것을 이미 말해 줍니다. 끝점이 맞아야 한다는 조건만 빼면 이것은 군의 조건 그대로입니다. 기본군은 그 조건이 저절로 채워지는 곳만 떼어 낸 것입니다.

기본군의 원소는 연속 경로 하나가 아니라 경로류, 곧 서로 경로 호모토픽인 닫힌 연속 경로를 모두 모은 집합입니다. 닫힌 연속 경로를 끝점을 붙든 채 연속적으로 움직여 얻는 것은 모두 같은 원소로 셉니다. 예컨대 $\mathbb{R}$에서는 $0$에서의 닫힌 연속 경로가 모두 상수 연속 경로로 줄어들어 기본군의 원소가 하나뿐입니다.

## 성질의 증명

:::proof
아래에서 "경로 (3)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "경로 호모토피 (6)"은 [[path-homotopy]]의, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "군양 (2)의 (i)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]]의 번호이다.

**집합이다.** $X$의 연속 경로는 함수 $[0, 1] \to X$이므로 [[function]]에 의해 $[0, 1] \times X$의 부분집합, 곧 $\mathscr{P}([0, 1] \times X)$의 원소이다. 경로류의 정의에 의해 $[\gamma]$는 $\mathscr{P}([0, 1] \times X)$의 부분집합, 곧 $\mathscr{P}(\mathscr{P}([0, 1] \times X))$의 원소이다. $\pi_1(X, x_0)$은 이 집합의 부분집합을 조건으로 정한 것이므로 [[power-set]]과 [[subset]]에 의해 집합이다. [[continuous-path|상수 연속 경로]]의 (1)에 의해 $x_0$의 상수 연속 경로 $c$는 $x_0$에서의 닫힌 연속 경로이므로 $[c] \in \pi_1(X, x_0)$이다.

**(1).** $a \in \pi_1(X, x_0)$이면 $a = [\gamma]$인 $x_0$에서의 닫힌 연속 경로 $\gamma$가 있다. 동치 (5)의 (i)에 의해 $\gamma \in [\gamma] = a$이므로 $a$는 공집합이 아니다. 경로 호모토피 (6)에 의해 $a = [\gamma]$의 원소는 모두 $x_0$에서 $x_0$로 가는 연속 경로이다. $\gamma' \in a$이면 동치 (5)의 (ii)에 의해 $[\gamma'] = [\gamma] = a$이다. 마지막 문장은 동치 (5)의 (ii)이다.

**(2).** $a, b \in \pi_1(X, x_0)$이고 $\gamma \in a$, $\delta \in b$라 하자. (1)에 의해 $\gamma$, $\delta$는 $x_0$에서의 닫힌 연속 경로이고 $a = [\gamma]$, $b = [\delta]$이다. $\gamma(1) = x_0 = \delta(0)$이므로 군양 (2)에 의해 $[\gamma][\delta]$는 정의되고, 군양 (2)의 (i)에 의해 $[\gamma][\delta] = [\gamma \ast \delta]$이다. 군양 (2)의 (ii)에 의해 이 곱은 두 집합 $a$, $b$에만 따르므로 $ab$는 대표를 고르는 것과 상관없이 정해진다. 경로 (3)에 의해 $\gamma \ast \delta$는 $\gamma(0) = x_0$에서 $\delta(1) = x_0$로 가는 연속 경로이므로 $ab = [\gamma \ast \delta] \in \pi_1(X, x_0)$이다. 따라서 $(a, b)$에 $ab$를 대응시키는 것은 $\pi_1(X, x_0) \times \pi_1(X, x_0)$에서 $\pi_1(X, x_0)$으로의 함수이고, [[binary-operation|이항연산]]의 정의에 의해 이항연산이다.

**(3).** [[group|군]]의 세 조건을 확인한다. $a, b, d \in \pi_1(X, x_0)$이고 $a = [\gamma]$, $b = [\delta]$, $d = [\varepsilon]$이라 하자. 여기서 $\gamma$, $\delta$, $\varepsilon$은 $x_0$에서의 닫힌 연속 경로이다.

- 결합법칙: 세 연속 경로가 모두 $x_0$에서 $x_0$로 가므로 군양 (3)의 류의 등식에 의해 $(ab)d = a(bd)$이다.
- 항등원: 군양 (4)를 $x = y = x_0$으로 쓰면 $[c][\gamma] = [\gamma]$이고 $[\gamma][c] = [\gamma]$이다. 곧 모든 $a \in \pi_1(X, x_0)$에서 $[c]a = a = a[c]$이고, 위에서 본 대로 $[c] \in \pi_1(X, x_0)$이다.
- 역원: 경로 (2)에 의해 $\gamma^-$는 $x_0$에서 $x_0$로 가는 연속 경로이므로 $[\gamma^-] \in \pi_1(X, x_0)$이다. 군양 (5)의 (ii)를 $x = y = x_0$으로 쓰면 $[\gamma][\gamma^-] = [c]$이고 $[\gamma^-][\gamma] = [c]$이다.

따라서 $\pi_1(X, x_0)$은 군이고, [[group|군]]의 "항등원과 역원의 기호"에 의해 그 항등원은 $[c]$, $[\gamma]$의 역원은 $[\gamma^-]$이다. $[\gamma^-]$가 대표 $\gamma$의 고름에 따르지 않는다는 것은 군양 (5)의 (iii)이 말하고, 역원이 하나뿐이라는 것에서도 나온다.

**(4).** $\pi_1(X, x_0)$의 원소가 하나뿐이라 하자. $[c] \in \pi_1(X, x_0)$이므로 그 원소는 $[c]$이다. $\gamma$가 $x_0$에서의 닫힌 연속 경로이면 $[\gamma] \in \pi_1(X, x_0)$이므로 $[\gamma] = [c]$이고, (1)에 의해 $\gamma$는 $c$와 경로 호모토픽이다. 거꾸로 $x_0$에서의 닫힌 연속 경로가 모두 $c$와 경로 호모토픽이라 하자. $a \in \pi_1(X, x_0)$이면 $a = [\gamma]$인 $x_0$에서의 닫힌 연속 경로 $\gamma$가 있고, (1)에 의해 $a = [\gamma] = [c]$이다. 따라서 $\pi_1(X, x_0) = \{[c]\}$이고 그 원소는 하나뿐이다.
:::

## 예시와 반례

:::example[실수 위의 기본군]
$X = \mathbb{R}$, $x_0 = 0$이라 하자. [[path-homotopy]]의 (2)의 (ii)를 $S = \mathbb{R}$로 쓰면 $0$에서의 닫힌 연속 경로는 모두 $0$의 상수 연속 경로 $c$와 경로 호모토픽이다. 따라서 (4)에 의해 $\pi_1(\mathbb{R}, 0) = \{[c]\}$이고 원소가 하나뿐이다. 예컨대 $\gamma(s) = s(1 - s)$는 $\gamma(0) = \gamma(1) = 0$인 연속 경로이고 상수 연속 경로가 아니지만 $[\gamma] = [c]$이다. 경로 호모토피는 $F(s, t) = (1 - t)\,s(1 - s)$로 주어지고, $F(0, t) = F(1, t) = 0$이다.
:::

:::example[원 위에서 거꾸로 가는 닫힌 연속 경로]
$\mathbb{T}$와 $e$, $e_0$은 [[circle-from-interval]]의 것이다. $e_0(s) = e(s)$는 $e(0) = e(1) = 1$이므로 $1$에서의 닫힌 연속 경로이고, $[e_0] \in \pi_1(\mathbb{T}, 1)$이다. (3)에 의해 $[e_0]^{-1} = [e_0^-]$이고, $e_0^-(s) = e(1 - s)$이다. [[circle-from-interval]]의 (1)의 (ii)에 의해 $e(1 - s) = e(-s)$이므로 $e_0^-$는 $s$를 $e(-s)$로 보내는 닫힌 연속 경로, 곧 원을 반대 방향으로 한 바퀴 도는 것이다. 또 (2)에 의해 $[e_0][e_0] = [e_0 \ast e_0]$이고, $e_0 \ast e_0$은 $s \le \tfrac{1}{2}$에서 $e(2s)$, $s \ge \tfrac{1}{2}$에서 $e(2s - 1) = e(2s)$의 값을 가지므로 $s$를 $e(2s)$로 보내는 닫힌 연속 경로이다.
:::

:::counterexample[밑점이 다르면 곱하지 않는다]
$X = \mathbb{R}$이고 $\gamma$를 $0$의 상수 연속 경로, $\delta$를 $1$의 상수 연속 경로라 하자. $[\gamma] \in \pi_1(\mathbb{R}, 0)$이고 $[\delta] \in \pi_1(\mathbb{R}, 1)$이지만 $\gamma(1) = 0 \ne 1 = \delta(0)$이므로 $[\gamma][\delta]$는 정의되지 않는다. 기본군의 곱은 밑점이 같은 닫힌 연속 경로의 경로류 사이에서만 쓴다. 두 기본군은 원소가 하나씩인 군이지만, [[path-homotopy]]의 (6)에 의해 $[\gamma]$의 원소는 모두 끝점이 $0$이고 $[\delta]$의 원소는 모두 끝점이 $1$이므로 $\pi_1(\mathbb{R}, 0)$과 $\pi_1(\mathbb{R}, 1)$은 같은 집합이 아니다.
:::

## 확인 질문

:::check[$\gamma$가 $x_0$에서의 닫힌 연속 경로이면 $[\gamma][\gamma^-]$와 $[\gamma^-][\gamma]$는 같은가?]
같다. (3)에 의해 둘 다 $\pi_1(X, x_0)$의 항등원 $[c]$이다. 시작점 $x$와 끝점 $y$가 다른 연속 경로에서는 [[groupoid-laws-for-paths|군양 법칙]]의 (5)에 의해 앞의 것은 $x$의, 뒤의 것은 $y$의 상수 연속 경로의 경로류여서 다르다. 닫힌 연속 경로에서는 $x = y = x_0$이어서 둘이 같아진다.
:::

:::check[$\pi_1(X, x_0)$의 항등원 $[c]$는 원소가 $c$ 하나뿐인 집합인가?]
그렇다고 할 수 없다. $[c]$는 $c$와 경로 호모토픽인 연속 경로 전체이다. 예시 '실수 위의 기본군'에서 $\gamma(s) = s(1 - s)$는 $c$와 다른 함수이지만 $[c]$에 속한다. 반대로 $X$가 한 점 $\{x_0\}$이면 $[0, 1]$에서 $\{x_0\}$로 가는 함수는 $c$ 하나뿐이므로 $[c] = \{c\}$이다.
:::
