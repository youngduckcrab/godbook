---
title: 재귀 함수의 그래프를 정하는 Δ₀ 논리식
title_en: Bounded Graph Formulas for Recursive Functions
aliases: [유계 그래프 논리식, 재귀 함수의 Σ₁ 그래프, bounded graph formula, Sigma_1 definition of the graph of a recursive function]
kind: lemma
field: logic-foundations
msc: ["03F30", "03D20"]
level: undergrad
proof: full
summary: 재귀 함수의 그래프는 산술의 표준 모형에서 Σ₁ 논리식으로 정의된다. 더 자세히, 모든 재귀 함수에는 상한 구실을 하는 변수 하나를 더 가진 Δ₀ 논리식이 있어, "이 값이다"인 것이 정확히 어떤 상한에서 그 논리식이 참일 때이고 상한을 키워도 참이 유지된다. 그래서 재귀 관계에 "어떤 y"를 붙인 것은 Σ₁ 논리식으로, "모든 y"를 붙인 것은 Π₁ 논리식으로 정할 수 있다.
requires: [structure-for-a-language, bounded-quantifier-and-sigma1-formulas, sigma-n-formulas, free-variables-and-sentences, primitive-recursive-function, partial-functions-of-several-variables, partial-recursive-function, decidable-set-and-relation, arithmetical-hierarchy, nonstandard-model-of-arithmetic, class-c-functions, unbounded-minimization, primitive-recursive-relation]
sources:
  - ref: open-logic-project-text
    loc: "Composition is Representable in Q, Proposition(rep-composition), content/incompleteness/representability-in-q/composition-representable.tex:74–99; Regular Minimization is Representable in Q, content/incompleteness/representability-in-q/minimization-representable.tex:12–24"
    checked: original
    note: "출처는 재귀 함수를 𝖰 에서 표현하는 논리식을 합성과 정칙 최소화를 따라 만든다. 합성에는 안쪽 함수의 값 y₀, …, y_{k−1} 이 있다고 말하는 ∃ 를 k개 붙이고, 최소화에는 y 에서 값이 0 이라는 것과 y 보다 작은 모든 w 에서 값이 0 이 아니라는 것을 ∧ 로 잇는다. 이 항목의 논리식도 같은 틀에서 만든다. 다른 점은 둘이다. 첫째, 출처의 ∃ 는 범위가 없고, 이 항목은 범위를 새 변수 b 하나로 묶어 논리식을 Δ₀ 로 두고 b 에 대해 단조롭다는 조건을 함께 증명한다. 둘째, 출처는 𝖰 에서의 도출을 보이고 이 항목은 𝔑 에서의 참만 다룬다. 출처는 합성의 일반형의 증명을 연습문제로 남긴다."
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Proposition 3.8 과 그 뒤의 설명"
    checked: original
    note: "출처의 Proposition 3.8 앞부분은 계산 가능 열거인 관계가 정확히 Σ⁰₁ 논리식으로 정의되는 관계라는 것이다. 출처는 부분 재귀 함수마다 'whose logical structure mimics the steps in the definition' 인 논리식을 만들 수 있다고 하고, 원시 재귀는 유한열의 부호로, 최소화는 범위 없는 ∃ 로 적는다고 한 뒤 자세한 것은 다른 책에 맡긴다. 이 항목은 원시 재귀 대신 덧셈, 곱셈, 같음의 특성함수에서 합성과 정칙 최소화만으로 모든 재귀 함수를 얻는다는 앞 강의의 정리를 쓰므로 원시 재귀를 따로 다루지 않는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$L_A$와 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, Δ₀ 논리식은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이며, Σ₁, Π₁ 논리식, $\mathfrak{N} \models A[\vec{n}/\vec{w}]$, $A$가 열 $\vec{w}$에서 정하는 관계는 [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]의 것이다. $\operatorname{FV}$는 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, $k$자리 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이며, $W_k$는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이다. 재귀 관계는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, $\exists y\, R(\vec{x}, y)$와 $\forall y\, R(\vec{x}, y)$는 [[arithmetical-hierarchy|산술 위계]]의 것이다. 아래에서 $k \ge 0$은 정수이다.

**유계 그래프 논리식.** $f$가 $k$자리 함수이고 $w_1, \dots, w_k, u, b$가 서로 다른 변수라 하자. $\theta$가 $\operatorname{FV}(\theta) \subseteq \{w_1, \dots, w_k, u, b\}$인 Δ₀ 논리식이고 모든 $\vec{n} \in W_k$와 모든 수 $m$에서 다음 두 조건이 성립할 때, $\theta$를 열 $\langle w_1, \dots, w_k, u, b \rangle$에서의 $f$의 **유계 그래프 논리식**(bounded graph formula)이라 한다. $\vec{w} = \langle w_1, \dots, w_k \rangle$로 쓴다.
- (a) $f(\vec{n}) = m$인 것은 정확히 어떤 수 $c$에서 $\mathfrak{N} \models \theta[\vec{n}, m, c/\vec{w}, u, b]$일 때이다.
- (b) $c \le c'$이고 $\mathfrak{N} \models \theta[\vec{n}, m, c/\vec{w}, u, b]$이면 $\mathfrak{N} \models \theta[\vec{n}, m, c'/\vec{w}, u, b]$이다.

다음이 성립한다.

1. (모든 재귀 함수에 있다) $f$가 $k$자리 재귀 함수이면, 서로 다른 $k + 2$개 변수의 **모든** 열에서 $f$의 유계 그래프 논리식이 있다.
2. (Σ₁ 로 정의되는 그래프) $f$가 $k$자리 재귀 함수이고 $w_1, \dots, w_k, u$가 서로 다른 변수이면, 열 $\langle w_1, \dots, w_k, u \rangle$에서 정하는 관계가 $f$의 그래프, 곧 $f(\vec{n}) = m$인 $\langle \vec{n}, m \rangle$ 전체인 Σ₁ 논리식이 있다. 열이 $\langle x_1, \dots, x_{k+1} \rangle$이면 이 논리식은 $f$의 그래프를 $\mathfrak{N}$에서 정의한다.
3. (재귀 관계) $R$이 $k$자리 재귀 관계이고 $w_1, \dots, w_k, b$가 서로 다른 변수이면, $\operatorname{FV}(\eta) \subseteq \{w_1, \dots, w_k, b\}$인 Δ₀ 논리식 $\eta$가 있어 모든 $\vec{n} \in W_k$에서 다음이 성립한다. $R(\vec{n})$인 것은 정확히 어떤 수 $c$에서 $\mathfrak{N} \models \eta[\vec{n}, c/\vec{w}, b]$일 때이고, $c \le c'$이면 $c$에서 참일 때 $c'$에서도 참이다.
4. (한정 기호 하나) $R$이 $(k+1)$자리 재귀 관계이고 $\vec{w} = \langle w_1, \dots, w_k \rangle$가 서로 다른 변수의 열이면, 열 $\vec{w}$에서 정하는 관계가 $\exists y\, R(\vec{x}, y)$인 Σ₁ 논리식과 $\forall y\, R(\vec{x}, y)$인 Π₁ 논리식이 있다.
:::

:::english
Let $k \ge 0$.

**Bounded graph formulas.** Let $f$ be a $k$-place function and let $w_1, \dots, w_k, u, b$ be distinct variables. A $\Delta_0$-formula $\theta$ whose free variables are among these is a **bounded graph formula** of $f$ along $\langle w_1, \dots, w_k, u, b \rangle$ if for all $\vec{n}$ and $m$:
- (a) $f(\vec{n}) = m$ iff $\mathfrak{N} \models \theta[\vec{n}, m, c/\vec{w}, u, b]$ for some number $c$;
- (b) if $c \le c'$ and $\theta$ holds at $\vec{n}, m, c$, then it holds at $\vec{n}, m, c'$.

1. Every $k$-place recursive function has a bounded graph formula along **every** list of $k + 2$ distinct variables.
2. For every list of $k + 1$ distinct variables there is a $\Sigma_1$-formula that determines the graph of $f$ along that list; along $\langle x_1, \dots, x_{k+1} \rangle$ it defines the graph of $f$ in $\mathfrak{N}$.
3. For every $k$-place recursive relation $R$ and distinct variables $w_1, \dots, w_k, b$ there is a $\Delta_0$-formula $\eta$ with free variables among them such that $R(\vec{n})$ holds iff $\eta$ holds at $\vec{n}, c$ for some $c$, and truth of $\eta$ is preserved when $c$ increases.
4. If $R$ is a $(k+1)$-place recursive relation, then along every list of $k$ distinct variables $\exists y\, R(\vec{x}, y)$ is determined by a $\Sigma_1$-formula and $\forall y\, R(\vec{x}, y)$ by a $\Pi_1$-formula.
:::

## 직관

함수 $h(n) = f(g(n))$의 값이 $m$이라는 것은 "$g(n) = y$이고 $f(y) = m$인 $y$가 있다"로 적습니다. 함수를 합성할 때마다 이런 $\exists$가 하나씩 늘고, 최소화를 하면 "$m$보다 작은 모든 $z$에서"가 앞에 붙습니다. 그대로 두면 $\exists$와 $\forall$이 여러 번 번갈아 나오는 논리식이 되어 Σ₁이라고 할 수 없습니다.

그래서 $\exists$의 범위를 모두 변수 하나 $b$로 묶습니다. $b$는 "필요한 중간값이 모두 이보다 작다"는 상한입니다. 그러면 나머지는 모두 유계 양화사이고, "그런 상한이 있다"는 $\exists b$ 하나만 맨 앞에 남습니다. 중간값이 여럿이어도 유한 개뿐이므로 상한은 하나로 충분합니다.

여러 부분이 저마다 다른 상한을 요구할 수 있습니다. 가장 큰 것을 잡으면 되는데, 그때 상한을 키워도 참이던 것이 거짓이 되지 않아야 합니다. 조건 (b)가 이것을 보장합니다. 그래서 (a)만이 아니라 (b)를 함께 귀납으로 증명합니다.

## 증명

:::idea
재귀 함수 전체는 덧셈, 곱셈, 같음의 특성함수와 기본 함수에서 합성과 정칙 최소화로 얻는 집합이다. 그 만드는 과정을 따라가는 귀납으로 "모든 열에서 유계 그래프 논리식이 있다"를 보인다. 합성은 안쪽 함수를 하나씩 없애고, 최소화에서는 "모든 $z$"의 범위를 $b$가 아니라 값의 변수 $u$로 둔다.
:::

:::hint[왜 "모든 열"인가]
합성에서 $g_i$의 값은 $f$의 $i$째 인자가 된다. $g_i$의 논리식에서 값의 자리에 놓인 변수와 $f$의 논리식에서 $i$째 인자의 자리에 놓인 변수가 같아야 한다. 귀납 가정이 모든 열에 대한 것이면 변수를 맞추어 고를 수 있다.
:::

:::hint[합성을 하나씩]
$f(g_1(\vec{n}), \dots, g_k(\vec{n}))$ 대신 $f(r_1, \dots, r_i, g_{i+1}(\vec{n}), \dots, g_k(\vec{n}))$을 $\vec{n}$과 $r_1, \dots, r_i$의 함수로 보고, $i = k$에서 $i = 0$까지 내려온다.
:::

:::proof
[[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]을 "BQ", [[sigma-n-formulas|Σₙ 논리식과 Πₙ 논리식]]을 "SN"으로 줄여 번호를 인용한다. 열이 정해져 있을 때 "$\mathfrak{N} \models A[\vec{n}/\vec{w}]$"를 "$A$가 $\vec{n}$에서 참이다"로 줄여 쓴다. 숫자항의 값은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1)에 의해 $\underline{0}$은 $0$, $\underline{1}$은 $1$이다. 아래의 논리식이 모두 Δ₀ 논리식이라는 것은 BQ의 (6)이다.

**(1)** $T$를, $k$가 $f$의 자리 수일 때 서로 다른 $k + 2$개 변수의 모든 열에서 유계 그래프 논리식을 갖는 함수 $f$ 전체의 집합이라 하자. [[class-c-functions|함수의 집합 C]]의 (3)에 의해 재귀 함수 전체는 그 항목의 $\operatorname{C}$이므로, 같은 항목의 (1)(ii)의 귀납 원리로 $\operatorname{C} \subseteq T$를 보이면 된다.

*기본 함수.* 열 $\langle w_1, \dots, w_k, u, b \rangle$가 주어졌다고 하자. 다음 논리식을 잡는다. $\chi_=$는 두 인자가 같으면 $1$, 다르면 $0$인 $2$자리 함수이다.

- $\operatorname{Zero}$($k = 0$)에는 $u \doteq \underline{0}$.
- $\operatorname{Succ}$($k = 1$)에는 $u \doteq \dot{s}\, w_1$.
- $\operatorname{Proj}^k_i$에는 $u \doteq w_i$.
- $\operatorname{add}$와 $\operatorname{mult}$($k = 2$)에는 $u \doteq w_1 \mathbin{\dot{+}} w_2$와 $u \doteq w_1 \mathbin{\dot{\times}} w_2$.
- $\chi_=$($k = 2$)에는 다음 논리식.
  $$
  \begin{aligned}
  &(w_1 \doteq w_2 \land u \doteq \underline{1}) \\
  &\ \lor (\neg\, w_1 \doteq w_2 \land u \doteq \underline{0})
  \end{aligned}
  $$

SN의 (4)(ii)와 $\mathfrak{N}$의 정의에 의해 이 논리식이 $\langle \vec{n}, m, c \rangle$에서 참인 것은 정확히 $f(\vec{n}) = m$일 때이다. $b$가 나오지 않으므로 $c$와 관계가 없고, 수 $c$는 적어도 하나 있으므로 (a)와 (b)가 성립한다.

*합성.* $f$가 $k$자리, $g_1, \dots, g_k$가 $\ell$자리 함수이고 모두 $T$의 원소라 하자. $h = \operatorname{Comp}_\ell(f, g_1, \dots, g_k)$와 열 $\langle w_1, \dots, w_\ell, u, b \rangle$가 주어졌다고 하자. 변수는 무한히 많으므로 이 열에 없는 서로 다른 변수 $y_1, \dots, y_k$를 번호가 작은 것부터 잡는다. $0 \le i \le k$에서 $h_i$를
$$
\begin{aligned}
&h_i(\vec{n}, r_1, \dots, r_i) \\
&= f(r_1, \dots, r_i, g_{i+1}(\vec{n}), \dots, g_k(\vec{n}))
\end{aligned}
$$
인 $(\ell + i)$자리 함수라 하자. $h_0 = h$이다. 다음을 $i = k$에서 $i = 0$까지 내려오며 보인다: 열 $\langle w_1, \dots, w_\ell, y_1, \dots, y_i, u, b \rangle$에서 $h_i$의 유계 그래프 논리식 $F_i$가 있다.

$i = k$이면 $h_k(\vec{n}, r_1, \dots, r_k) = f(r_1, \dots, r_k)$이다. $f \in T$이므로 열 $\langle y_1, \dots, y_k, u, b \rangle$에서 $f$의 유계 그래프 논리식 $F_k$가 있다. SN의 (4)(i)에 의해 이것을 앞에 $w_1, \dots, w_\ell$을 더한 열에서 읽어도 $w_j$의 값과 관계없이 참이 같으므로, $F_k$는 $h_k$의 유계 그래프 논리식이다.

$1 \le i \le k$이고 $F_i$가 있다고 하자. $g_i \in T$이므로 열 $\langle w_1, \dots, w_\ell, y_i, b \rangle$에서 $g_i$의 유계 그래프 논리식 $\theta_i$가 있다.
$$
F_{i-1} = (\exists y_i \mathrel{\dot{<}} b)\, (\theta_i \land F_i)
$$
로 둔다. $y_i$와 $b$는 다른 변수이므로 이것은 Δ₀ 논리식이고, BQ의 (5)(i)에 의해 자유변수는 $w_1, \dots, w_\ell, y_1, \dots, y_{i-1}, u, b$ 가운데 있다. $\vec{r} = \langle r_1, \dots, r_{i-1} \rangle$로 쓰면 SN의 (4)(i)–(iii)에 의해, $F_{i-1}$이 $\langle \vec{n}, \vec{r}, m, c \rangle$에서 참인 것은 정확히 다음과 같은 수 $r$이 있을 때이다: $r < c$이고, $\theta_i$가 $\langle \vec{n}, r, c \rangle$에서 참이고, $F_i$가 $\langle \vec{n}, \vec{r}, r, m, c \rangle$에서 참이다.

- (b) $c \le c'$이고 $c$에서 그런 $r$이 있으면, $r < c'$이고 $\theta_i$와 $F_i$의 (b)에 의해 같은 $r$이 $c'$에서도 조건을 만족한다.
- (a)의 한 방향. $c$와 $r$이 위와 같으면 $\theta_i$의 (a)에 의해 $g_i(\vec{n}) = r$이고 $F_i$의 (a)에 의해 $h_i(\vec{n}, \vec{r}, r) = m$이다. 그래서 $h_{i-1}(\vec{n}, \vec{r}) = h_i(\vec{n}, \vec{r}, g_i(\vec{n})) = m$이다.
- (a)의 다른 방향. $h_{i-1}(\vec{n}, \vec{r}) = m$이라 하고 $r = g_i(\vec{n})$으로 두면 $h_i(\vec{n}, \vec{r}, r) = m$이다. $\theta_i$와 $F_i$의 (a)에 의해 $\theta_i$가 $\langle \vec{n}, r, c_1 \rangle$에서 참인 $c_1$과 $F_i$가 $\langle \vec{n}, \vec{r}, r, m, c_2 \rangle$에서 참인 $c_2$가 있다. $c$를 $r + 1$, $c_1$, $c_2$ 가운데 가장 큰 수로 두면 (b)에 의해 둘 다 $c$에서 참이고 $r < c$이므로 $F_{i-1}$은 $\langle \vec{n}, \vec{r}, m, c \rangle$에서 참이다.

그래서 $F_{i-1}$은 $h_{i-1}$의 유계 그래프 논리식이고, $F_0$이 주어진 열에서 $h$의 유계 그래프 논리식이다. $k = 0$이면 내려올 것이 없고 $F_0 = F_k$는 $f$의 것이다.

*정칙 최소화.* $g$가 $T$의 원소인 정칙인 $(k+1)$자리 함수이고 $h = \operatorname{Mn}(g)$라 하자. 열 $\langle w_1, \dots, w_k, u, b \rangle$가 주어졌다고 하고, 이 열에 없는 서로 다른 변수 $v$, $z$를 잡는다. $g \in T$이므로 열 $\langle w_1, \dots, w_k, u, v, b \rangle$에서 $g$의 유계 그래프 논리식 $\theta$와, 열 $\langle w_1, \dots, w_k, z, v, b \rangle$에서 $g$의 유계 그래프 논리식 $\theta'$이 있다. 값의 변수는 둘 다 $v$이다.
$$
\begin{aligned}
\theta_h =\ &(\exists v \mathrel{\dot{<}} b)\, (v \doteq \underline{0} \land \theta) \\
&\land (\forall z \mathrel{\dot{<}} u) (\exists v \mathrel{\dot{<}} b) \\
&\qquad (\neg\, v \doteq \underline{0} \land \theta')
\end{aligned}
$$
로 둔다. $v$, $z$, $u$, $b$가 서로 다른 변수이므로 이것은 Δ₀ 논리식이고, 자유변수는 $w_1, \dots, w_k, u, b$ 가운데 있다. SN의 (4)에 의해 $\theta_h$가 $\langle \vec{n}, m, c \rangle$에서 참인 것은 정확히 다음 두 조건이 성립할 때이다.

- (α) $0 < c$이고 $\theta$가 $\langle \vec{n}, m, 0, c \rangle$에서 참이다.
- (β) $p < m$인 모든 수 $p$마다, $r < c$이고 $r \ne 0$이며 $\theta'$이 $\langle \vec{n}, p, r, c \rangle$에서 참인 수 $r$이 있다.

(b)를 보자. $c \le c'$이고 $c$에서 (α)와 (β)가 성립하면, $\theta$와 $\theta'$의 (b)에 의해 (α)가 $c'$에서 성립하고, (β)의 $p$마다 같은 $r$이 $c'$에서도 조건을 만족한다. (β)에서 $p$의 범위는 $m$이 정하고 $c$에 따라 바뀌지 않으므로, $c'$에서 새로 확인할 $p$가 없다.

(a)의 한 방향을 보자. $c$에서 (α)와 (β)가 성립하면 $\theta$와 $\theta'$의 (a)에 의해 $g(\vec{n}, m) = 0$이고, $p < m$인 모든 $p$에서 $g(\vec{n}, p) = r \ne 0$이다. $g$는 전역이므로 [[unbounded-minimization|최소화]]의 (2)에 의해 $h(\vec{n}) = m$이다.

(a)의 다른 방향을 보자. $h(\vec{n}) = m$이면 최소화의 (2)에 의해 $g(\vec{n}, m) = 0$이고 $p < m$인 모든 $p$에서 $g(\vec{n}, p) \ne 0$이다. $\theta$의 (a)와 (b)에 의해 $c_0 \ge 1$이고 $\theta$가 $\langle \vec{n}, m, 0, c_0 \rangle$에서 참인 $c_0$이 있다. 이제 $0 \le q \le m$인 모든 $q$에서, $p < q$인 모든 $p$마다 $g(\vec{n}, p) < c$이고 $\theta'$이 $\langle \vec{n}, p, g(\vec{n}, p), c \rangle$에서 참인 $c \ge c_0$이 있음을 $q$에 대한 귀납으로 보인다. $q = 0$이면 $c = c_0$이다. $q < m$에서 $c$가 있으면, $\theta'$의 (a)에 의해 $\theta'$이 $\langle \vec{n}, q, g(\vec{n}, q), c_1 \rangle$에서 참인 $c_1$이 있고, $c$, $c_1$, $g(\vec{n}, q) + 1$ 가운데 가장 큰 수가 (b)에 의해 $q + 1$에서 조건을 만족한다. $q = m$에서 얻은 $c$에서, $\theta$의 (b)에 의해 (α)가 성립하고 $r = g(\vec{n}, p)$로 (β)가 성립한다. $m = 0$이면 (β)는 확인할 것이 없는 조건이다.

그래서 $T$는 귀납 원리의 세 조건을 만족하고 $\operatorname{C} \subseteq T$이다.

**(2)** $w_1, \dots, w_k, u$가 아닌 변수 $b$를 잡고, (1)로 열 $\langle w_1, \dots, w_k, u, b \rangle$에서 $f$의 유계 그래프 논리식 $\theta$를 잡는다. $\exists b\, \theta$는 Σ₁ 논리식이고, SN의 (4)(iii)에 의해 이것이 $\langle \vec{n}, m \rangle$에서 참인 것은 정확히 $\theta$가 $\langle \vec{n}, m, c \rangle$에서 참인 $c$가 있을 때, 곧 (a)에 의해 $f(\vec{n}) = m$일 때이다. 마지막 문장은 SN의 (5)이다.

**(3)** $w_1, \dots, w_k, b$가 아닌 변수 $u$를 잡는다. $R$의 특성함수 $\chi_R$([[primitive-recursive-relation|원시 재귀 관계]])는 재귀 함수이므로, 열 $\langle w_1, \dots, w_k, u, b \rangle$에서 $\chi_R$의 유계 그래프 논리식 $\theta$가 있다. $\eta = (\exists u \mathrel{\dot{<}} b)\, (u \doteq \underline{1} \land \theta)$로 둔다. $\eta$가 $\langle \vec{n}, c \rangle$에서 참인 것은 정확히 $1 < c$이고 $\theta$가 $\langle \vec{n}, 1, c \rangle$에서 참일 때이다. $\theta$의 (b)에 의해 $c$를 키워도 참이다. $\theta$의 (a)에 의해, 그런 $c$가 있으면 $\chi_R(\vec{n}) = 1$이고, 거꾸로 $\chi_R(\vec{n}) = 1$이면 $\theta$가 $\langle \vec{n}, 1, c \rangle$에서 참인 $c$를 $2$ 이상으로 키워 잡을 수 있다.

**(4)** $w_1, \dots, w_k$가 아닌 서로 다른 변수 $y$, $b$를 잡고, (3)으로 열 $\langle w_1, \dots, w_k, y, b \rangle$에서 $R$의 $\eta$를 잡는다. $A = \exists b\, (\exists y \mathrel{\dot{<}} b)\, \eta$는 Σ₁ 논리식이고, $\vec{n}$에서 참인 것은 정확히 $\eta$가 $\langle \vec{n}, m, c \rangle$에서 참인 $c$와 $m < c$가 있을 때이다. 그런 $m$, $c$가 있으면 $R(\vec{n}, m)$이다. 거꾸로 $R(\vec{n}, m)$이면 $\eta$가 $\langle \vec{n}, m, c \rangle$에서 참인 $c$가 있고, $c$를 $m + 1$ 이상으로 키워도 참이다. 그래서 $A$가 정하는 관계는 $\exists y\, R(\vec{x}, y)$이다.

$R$의 여집합 $W_{k+1} - R$도 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)에 의해 재귀 관계이므로, $R(\vec{n}, m)$이 아닌 $m$이 있는 $\vec{n}$ 전체를 정하는 Σ₁ 논리식 $A'$이 있다. SN의 (3)이 $A'$에 주는 Π₁ 논리식은 $\operatorname{FV}(A')$과 같은 자유변수를 갖고, $\vec{n}$에서 참인 것은 정확히 $A'$이 $\vec{n}$에서 참이 아닐 때, 곧 모든 $m$에서 $R(\vec{n}, m)$일 때이다.
:::

## 예시와 반례

:::example[합성 하나]
$g(x) = x \cdot x$에 열 $\langle w, y, b \rangle$에서 유계 그래프 논리식 $y \doteq w \mathbin{\dot{\times}} w$를, $\operatorname{Succ}$에 열 $\langle y, u, b \rangle$에서 $u \doteq \dot{s}\, y$를 쓰면, $h(x) = x \cdot x + 1$의 논리식은
$$
\begin{aligned}
&(\exists y \mathrel{\dot{<}} b) \\
&\ (y \doteq w \mathbin{\dot{\times}} w \land u \doteq \dot{s}\, y)
\end{aligned}
$$
입니다. $n = 3$, $m = 10$에서는 중간값 $y = 9$가 $c$보다 작아야 하므로 $c \ge 10$일 때 참이고 $c \le 9$이면 거짓입니다. $m \ne 10$이면 어떤 $c$에서도 거짓입니다.
:::

:::example[최소화 하나]
$n = m$이면 $g(n, m) = 0$이고 아니면 $g(n, m) = 1$인 $2$자리 함수 $g$는 정칙이고 $\operatorname{Mn}(g)$는 $h(n) = n$입니다. $g$의 유계 그래프 논리식으로 열 $\langle w, u, v, b \rangle$에서 $(w \doteq u \land v \doteq \underline{0}) \lor (\neg\, w \doteq u \land v \doteq \underline{1})$을 쓰고, 둘째 것은 $u$ 자리에 $z$를 둔 것을 씁니다. 증명의 (α)는 "$0 < c$이고 $n = m$", (β)는 "$p < m$인 모든 $p$마다 $1 < c$이고 $n \ne p$"가 됩니다. $n = m = 0$이면 (β)에 확인할 것이 없으므로 $c \ge 1$일 때 참이고, $n = m \ge 1$이면 $c \ge 2$일 때 참입니다. $n \ne m$이면 (α)가 거짓입니다.
:::

:::counterexample[(b)가 없으면 합성이 깨진다]
값이 늘 $0$인 $1$자리 함수 $g_1 = g_2$에 $\theta_1 = (y_1 \doteq \underline{0} \land b \doteq \underline{5})$, $\theta_2 = (y_2 \doteq \underline{0} \land b \doteq \underline{6})$을 쓴다고 합시다. 둘 다 조건 (a)를 만족합니다. $\theta_1$은 $c = 5$에서, $\theta_2$는 $c = 6$에서 참이 되기 때문입니다. 그러나 $\operatorname{add}$와 합성한
$$
\begin{aligned}
&(\exists y_1 \mathrel{\dot{<}} b)\, (\theta_1 \land (\exists y_2 \mathrel{\dot{<}} b) \\
&\quad (\theta_2 \land u \doteq y_1 \mathbin{\dot{+}} y_2))
\end{aligned}
$$
는 $c = 5$이면서 $c = 6$이어야 참이므로 어디에서도 참이 아닙니다. 합성한 함수의 값은 $0$이므로 (a)가 깨집니다. $\theta_1$과 $\theta_2$는 (b)를 만족하지 않습니다.
:::

## 확인 질문

:::check[최소화의 논리식에서 $(\forall z \mathrel{\dot{<}} u)$를 $(\forall z \mathrel{\dot{<}} b)$로 바꾸면 어떻게 되는가?]
위의 "최소화 하나"의 예에서 $n = m = 1$을 봅시다. 바꾼 논리식이 참이려면 $p < c$인 모든 $p$에서 $g(1, p)$가 $0$이 아니고 $c$보다 작아야 합니다. $p = 0$에서 $g(1, 0) = 1 < c$여야 하므로 $c \ge 2$인데, 그러면 $p = 1$도 확인해야 하고 $g(1, 1) = 0$이므로 거짓입니다. $c = 1$이면 $1 < c$가 아니어서, $c = 0$이면 (α)의 $0 < c$가 아니어서 거짓입니다. 그래서 $h(1) = 1$인데도 참이 되는 $c$가 없어 (a)가 깨집니다. $p$의 범위는 상한이 아니라 값 $m$이 정해야 합니다.
:::

:::check[(4)의 증명에서 $\exists b\, \exists y\, \eta$라 하지 않고 $\exists b\, (\exists y \mathrel{\dot{<}} b)\, \eta$라 한 까닭은?]
둘은 $\mathfrak{N}$에서 같은 관계를 정합니다. 그러나 Σ₁ 논리식은 Δ₀ 논리식 앞에 $\exists$를 **하나** 붙인 것으로 정의했으므로 $\exists b\, \exists y\, \eta$는 이 정의에 맞는 꼴이라고 바로 말할 수 없습니다. $(\exists y \mathrel{\dot{<}} b)\, \eta$는 유계 양화이므로 Δ₀ 논리식입니다. $\eta$의 참이 $c$를 키워도 유지되므로 $y$의 범위를 같은 $b$로 묶을 수 있습니다.
:::
