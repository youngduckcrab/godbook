---
title: 콜모고로프의 확장 정리
title_en: "Kolmogorov Extension Theorem"
aliases: ["콜모고로프 확장 정리", "일관된 유한차원 분포", "유한차원 분포의 확장", "조건부 분포함수로 확률변수열 만들기", "Kolmogorov extension theorem", "consistent finite-dimensional distributions", "projective limit of measures"]
kind: theorem
field: probability
msc: ["60G05", "28A35", "60A10"]
level: grad
summary: "유한 개의 좌표의 분포가 모두 같으면 무한 열의 분포도 같다는 것을 가정 없이 증명한다. 조건 (L) 아래에서는 서로 일관된 유한 개의 좌표의 분포가 주어지면 그것을 갖는 실수 확률변수열을 조건부 분포함수와 독립인 고른 확률변수로 차례로 만든다. 이 꼴의 확장 정리는 (L)과 같은 말이다."
requires: [regular-conditional-distribution-function, independent-sequences-with-given-laws, measure-extension-theorem, coin-tosses-and-uniform-measure, independence-of-sigma-algebras, conditional-expectation-given-a-sigma-algebra, law-of-a-random-variable, probability-space, product-measure, pi-lambda-theorem, generated-sigma-algebra, set-algebra-probability, measurable-function, measure-examples, recursion-theorem, expectation-of-independent-products]
proof: full
sources:
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Constructions/KolmogorovExtension.lean:55, :69, :99, :108, :116, :127"
    checked: original
    note: "출처는 아무 첨자집합 위에서, 완비인 유사거리로 위상이 정해지는 둘째 가산 공간들의 유한 곱 위에 주어진 유한 측도의 일관된 족에 대하여 사영 극한을 만든다. 길은 집합마다 안쪽에서 콤팩트 집합으로 어림해 유한 개의 좌표로 정해지는 집합 위의 함수가 가산 가법임을 보이고(:55, :69, :99) 측도로 확장하는 것이다(:116). 이 항목은 첨자가 자연수이고 상태가 실수인 확률만 다루며, 집합마다 콤팩트 집합을 잡는 대신 (3)에서 조건부 분포함수와 왼쪽 역함수로 확률변수를 차례로 만든다. 존재에는 조건 (L)을 가정으로 적는다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.3.2절 Infinite sequence of coin tosses (p.4–6)"
    checked: original
    note: "출처는 동전의 무한열에서 앞 몇 번의 결과로 정해지는 사건의 확률을 먼저 정하고, 그 사건들이 생성한 σ-대수로 확률을 넓히는 방법이 하나뿐이라고 적으며 확장정리에 맡긴다. (4)의 (c)의 분포는 앞면의 확률이 1/2 일 때의 같은 대상이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 2절 Proposition 2.1 (p.130), Theorem 2.3 (p.131)"
    checked: original
    note: "가산 상태의 마르코프 연쇄에서, 출처는 [0, 1) 위의 독립이고 고른 확률변수로 다음 상태를 차례로 정하고 그 열이 정하는 사상의 상으로 수열의 공간 위의 확률을 만든다. 유일성은 앞 몇 개의 좌표로 정해지는 집합에서 값이 같다는 것과 단조족 정리로 얻는다. (2)와 (3)은 조건부 분포함수와 왼쪽 역함수로 같은 길을 실숫값 열에 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수열은 [[probability-space|확률공간과 확률변수]], 분포, 분포함수, $\mathscr{B}(\mathbb{R}^n)$, $R_c$는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. $\sigma(\mathcal{C})$는 [[generated-sigma-algebra|생성한 σ-대수]], 집합대수는 [[set-algebra-probability|집합대수와 그 위의 확률]], 독립과 $\sigma(X_i : i \in J)$는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 조건 (L), $\mathscr{B}([0, 1))$, $\lambda$는 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]], 고른 확률변수는 [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]], 왼쪽 역함수 $q_F$는 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 것이다. 분포함수의 가측인 족 $F$와 $Q_F$, 조건부 분포함수는 [[regular-conditional-distribution-function|조건부 분포함수]]의 것이다.

**실수의 무한 열의 공간.** 실수열 $x = (x_1, x_2, \dots)$ 전체의 집합을 $\mathbb{R}^{\mathbb{N}}$으로 쓴다. 자연수 $n$과 $B \in \mathscr{B}(\mathbb{R}^n)$에 대하여
$$
[B]_n = \{x \in \mathbb{R}^{\mathbb{N}} : (x_1, \dots, x_n) \in B\}
$$
로 두고, 이런 집합 전체의 집합족을 $\mathcal{A}_\infty$, $\mathcal{B}_\infty = \sigma(\mathcal{A}_\infty)$라 하자. 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 확률변수열 $(X_n)$에 대하여 $\{(X_n) \in E\}$는 $(X_1(\omega), X_2(\omega), \dots) \in E$인 $\omega$ 전체이다.

**일관된 분포의 열.** 자연수 $n$마다 $\mathscr{B}(\mathbb{R}^n)$ 위의 측도 $\nu_n$이 $\nu_n(\mathbb{R}^n) = 1$이 되게 주어져 있다고 하자. 모든 $n$과 $B \in \mathscr{B}(\mathbb{R}^n)$에서
$$
\begin{aligned}
&\nu_{n+1}(\{a \in \mathbb{R}^{n+1} : \\
&\qquad (a_1, \dots, a_n) \in B\}) = \nu_n(B)
\end{aligned}
$$
일 때 $(\nu_n)$을 **일관된 분포의 열**(consistent sequence of distributions)이라 한다.

다음이 성립한다.

1. (유한 개의 좌표가 정하는 것)
   - (i) $\mathcal{A}_\infty$는 $\mathbb{R}^{\mathbb{N}}$ 위의 집합대수이다. $(X_n)$이 확률변수열이고 $E \in \mathcal{B}_\infty$이면 $\{(X_n) \in E\} \in \sigma(X_i : i \in \mathbb{N})$이다. $n$번째 항이 $(X_1, \dots, X_n)$의 분포인 열은 일관된 분포의 열이다.
   - (ii) $\mathcal{Q}$, $\mathcal{Q}'$이 $\mathcal{B}_\infty$ 위의 측도로서 $\mathcal{Q}(\mathbb{R}^{\mathbb{N}}) = \mathcal{Q}'(\mathbb{R}^{\mathbb{N}}) = 1$이고, 모든 $n$과 $c \in \mathbb{R}^n$에서 $\mathcal{Q}([R_c]_n) = \mathcal{Q}'([R_c]_n)$이면 $\mathcal{Q} = \mathcal{Q}'$이다.
   - (iii) $(X_n)$과 $(X'_n)$이 각각 확률공간 $(\Omega, \mathcal{F}, P)$, $(\Omega', \mathcal{F}', P')$ 위의 확률변수열이고 모든 $n$에서 $(X_1, \dots, X_n)$과 $(X'_1, \dots, X'_n)$의 분포가 같으면, 모든 $E \in \mathcal{B}_\infty$에서 $P((X_n) \in E) = P'((X'_n) \in E)$이다.
2. (조건부 분포함수를 차례로 주기) $F_1$이 분포함수이고, 자연수 $n$마다 $(\mathbb{R}^n, \mathscr{B}(\mathbb{R}^n))$ 위의 분포함수의 가측인 족 $F_{n+1}$이 주어져 있다고 하자. 확률변수열 $(X_n)$에 대한 다음 조건을 (C)라 하자. $X_1$의 분포함수는 $F_1$이고, 모든 자연수 $n$에서 $(\omega, x)$에서의 값이 $F_{n+1}((X_1(\omega), \dots, X_n(\omega)), x)$인 함수는 $\sigma(X_1, \dots, X_n)$이 주어졌을 때 $X_{n+1}$의 조건부 분포함수이다.
   - (i) $(U_n)$이 어떤 확률공간 위의 독립인 확률변수열이고 모든 $U_n$이 $[0, 1)$에서 고르다고 하자. $X_1 = q_{F_1}(U_1)$, $X_{n+1} = Q_{F_{n+1}}((X_1, \dots, X_n), U_{n+1})$로 정한 $(X_n)$은 (C)를 만족한다.
   - (ii) (C)를 만족하는 두 확률변수열은 서로 다른 확률공간 위에 있어도 모든 $n$에서 앞 $n$개의 분포가 같다.
   - (iii) (L)이 성립하면 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$ 위에 (C)를 만족하는 확률변수열이 있다.
3. (콜모고로프의 확장 정리) (L)이 성립하고 $(\nu_n)$이 일관된 분포의 열이라 하자.
   - (i) 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$ 위에 확률변수열 $(X_n)$이 있어 모든 $n$에서 $(X_1, \dots, X_n)$의 분포는 $\nu_n$이다.
   - (ii) $\mathcal{B}_\infty$ 위의 측도 $\mathcal{Q}$로서 모든 $n$과 $B \in \mathscr{B}(\mathbb{R}^n)$에서 $\mathcal{Q}([B]_n) = \nu_n(B)$인 것이 정확히 하나 있다.
4. (조건 (L)과 같은 말) $B \in \mathscr{B}(\mathbb{R}^n)$에 대하여 모든 좌표가 $0$이거나 $1$인 $B$의 원소의 개수를 $k_n(B)$라 하고 $\beta_n(B) = 2^{-n} k_n(B)$로 두자. $(\beta_n)$은 일관된 분포의 열이고, 다음은 서로 같은 말이다.
   - (a) (L)이 성립한다.
   - (b) 일관된 분포의 열 $(\nu_n)$마다, 모든 $n$에서 $(X_1, \dots, X_n)$의 분포가 $\nu_n$인 확률변수열 $(X_n)$이 있는 확률공간이 있다.
   - (c) 모든 $n$에서 $(X_1, \dots, X_n)$의 분포가 $\beta_n$인 확률변수열 $(X_n)$이 있는 확률공간이 있다.

(1)과 (2)의 (i), (ii), 그리고 (4)의 세 조건이 같다는 것은 (L)을 가정하지 않는다.
:::

:::english
Probability spaces and sequences of random variables, laws, distribution functions, $\mathscr{B}(\mathbb{R}^n)$ and $R_c$, $\sigma(\mathcal{C})$, algebras of sets, independence and $\sigma(X_i : i \in J)$, condition (L) with $\mathscr{B}([0, 1))$ and $\lambda$, uniform random variables, and the left inverse $q_F$ are as defined earlier in the course. Measurable families $F$ of distribution functions, $Q_F$, and regular conditional distribution functions are those of the preceding item.

**The space of infinite sequences of reals.** Write $\mathbb{R}^{\mathbb{N}}$ for the set of all real sequences $x = (x_1, x_2, \dots)$. For a natural number $n$ and $B \in \mathscr{B}(\mathbb{R}^n)$ put
$$
[B]_n = \{x \in \mathbb{R}^{\mathbb{N}} : (x_1, \dots, x_n) \in B\},
$$
let $\mathcal{A}_\infty$ be the family of all such sets, and let $\mathcal{B}_\infty = \sigma(\mathcal{A}_\infty)$. For a sequence $(X_n)$ of random variables on a probability space $(\Omega, \mathcal{F}, P)$, $\{(X_n) \in E\}$ is the set of $\omega$ with $(X_1(\omega), X_2(\omega), \dots) \in E$.

**Consistent sequences.** Suppose that for each natural number $n$ a measure $\nu_n$ on $\mathscr{B}(\mathbb{R}^n)$ with $\nu_n(\mathbb{R}^n) = 1$ is given. When
$$
\begin{aligned}
&\nu_{n+1}(\{a \in \mathbb{R}^{n+1} : \\
&\qquad (a_1, \dots, a_n) \in B\}) = \nu_n(B)
\end{aligned}
$$
for all $n$ and all $B \in \mathscr{B}(\mathbb{R}^n)$, $(\nu_n)$ is called a **consistent sequence of distributions**.

The following hold.

1. (What finitely many coordinates determine)
   - (i) $\mathcal{A}_\infty$ is an algebra of sets on $\mathbb{R}^{\mathbb{N}}$. If $(X_n)$ is a sequence of random variables and $E \in \mathcal{B}_\infty$, then $\{(X_n) \in E\} \in \sigma(X_i : i \in \mathbb{N})$. The sequence whose $n$th term is the law of $(X_1, \dots, X_n)$ is a consistent sequence of distributions.
   - (ii) If $\mathcal{Q}$, $\mathcal{Q}'$ are measures on $\mathcal{B}_\infty$ with $\mathcal{Q}(\mathbb{R}^{\mathbb{N}}) = \mathcal{Q}'(\mathbb{R}^{\mathbb{N}}) = 1$ and $\mathcal{Q}([R_c]_n) = \mathcal{Q}'([R_c]_n)$ for all $n$ and $c \in \mathbb{R}^n$, then $\mathcal{Q} = \mathcal{Q}'$.
   - (iii) If $(X_n)$ and $(X'_n)$ are sequences of random variables on probability spaces $(\Omega, \mathcal{F}, P)$ and $(\Omega', \mathcal{F}', P')$ respectively, and $(X_1, \dots, X_n)$ and $(X'_1, \dots, X'_n)$ have the same law for every $n$, then $P((X_n) \in E) = P'((X'_n) \in E)$ for every $E \in \mathcal{B}_\infty$.
2. (Prescribing conditional distribution functions one after another) Let $F_1$ be a distribution function, and for each natural number $n$ let a measurable family $F_{n+1}$ of distribution functions on $(\mathbb{R}^n, \mathscr{B}(\mathbb{R}^n))$ be given. Call the following condition on a sequence $(X_n)$ of random variables **(C)**. The distribution function of $X_1$ is $F_1$, and for every natural number $n$ the function with value $F_{n+1}((X_1(\omega), \dots, X_n(\omega)), x)$ at $(\omega, x)$ is a regular conditional distribution function of $X_{n+1}$ given $\sigma(X_1, \dots, X_n)$.
   - (i) Let $(U_n)$ be an independent sequence of random variables on some probability space, each $U_n$ uniform on $[0, 1)$. The sequence $(X_n)$ defined by $X_1 = q_{F_1}(U_1)$ and $X_{n+1} = Q_{F_{n+1}}((X_1, \dots, X_n), U_{n+1})$ satisfies (C).
   - (ii) Two sequences of random variables satisfying (C), even on different probability spaces, have the same law of the first $n$ terms for every $n$.
   - (iii) If (L) holds, there is a sequence of random variables satisfying (C) on the probability space $([0, 1), \mathscr{B}([0, 1)), \lambda)$.
3. (Kolmogorov extension theorem) Suppose (L) holds and $(\nu_n)$ is a consistent sequence of distributions.
   - (i) There is a sequence $(X_n)$ of random variables on the probability space $([0, 1), \mathscr{B}([0, 1)), \lambda)$ such that $(X_1, \dots, X_n)$ has law $\nu_n$ for every $n$.
   - (ii) There is exactly one measure $\mathcal{Q}$ on $\mathcal{B}_\infty$ with $\mathcal{Q}([B]_n) = \nu_n(B)$ for all $n$ and $B \in \mathscr{B}(\mathbb{R}^n)$.
4. (Equivalence with condition (L)) For $B \in \mathscr{B}(\mathbb{R}^n)$ let $k_n(B)$ be the number of elements of $B$ all of whose coordinates are $0$ or $1$, and put $\beta_n(B) = 2^{-n} k_n(B)$. Then $(\beta_n)$ is a consistent sequence of distributions, and the following are equivalent.
   - (a) (L) holds.
   - (b) For every consistent sequence $(\nu_n)$ of distributions there is a probability space with a sequence $(X_n)$ of random variables such that $(X_1, \dots, X_n)$ has law $\nu_n$ for every $n$.
   - (c) There is a probability space with a sequence $(X_n)$ of random variables such that $(X_1, \dots, X_n)$ has law $\beta_n$ for every $n$.

Part (1), parts (i) and (ii) of (2), and the equivalence of the three conditions in (4) do not assume (L).
:::

## 직관

확률변수의 무한 열을 다룰 때 우리가 실제로 적을 수 있는 것은 앞의 몇 개가 함께 어떻게 움직이는지입니다. 앞 $n$개의 분포 $\nu_n$을 모든 $n$에서 적어 주면 무한 열 하나가 정해질까요? 적어도 앞뒤가 맞아야 합니다. 앞 $n+1$개의 분포에서 마지막 것을 잊으면 앞 $n$개의 분포가 나와야 합니다. 이것이 일관되다는 조건이고, 정리는 (L) 아래에서 그것이면 충분하다고 말합니다.

증명은 이야기를 한 줄씩 이어 쓰는 것과 같습니다. 앞의 $n$개가 이미 정해졌을 때 다음 값이 어떤 분포를 따라야 하는지는 $\nu_{n+1}$이 알려 줍니다. 그것이 조건부 분포함수입니다. 여기에 지금까지와 독립인 고른 수 하나를 넣으면 다음 값이 나옵니다. 고른 수가 줄마다 하나씩 필요하므로 무한히 많이 있어야 하고, 바로 그것을 (L)이 대 줍니다.

앞에서 [[path-space-over-countable-times|가산 개의 시각 위의 경로 공간]]을 만들 때는 상태가 가산 개였고, 유한 개의 시각으로 정해지는 집합에만 확률을 주었습니다. 여기서는 상태가 실수이고 확률이 σ-대수 전체에 놓입니다. 그 대가로 존재에 (L)이 가정으로 붙습니다. 확률이 둘일 수 없다는 쪽에는 가정이 붙지 않습니다.

## 증명

:::idea
하나뿐이라는 것은 앞 몇 개의 좌표로 정해지는 집합들이 π-계를 이룬다는 데서 나온다. 존재는 $\nu_{n+1}$에서 앞 $n$개의 좌표가 주어졌을 때 마지막 좌표의 조건부 분포함수를 식으로 꺼낸 다음, 독립인 고른 확률변수로 그것을 되살리며 한 개씩 늘리는 것이다.
:::

:::hint
$(X_1, \dots, X_n)$의 분포와 $F_{n+1}$을 알면 $P((X_1, \dots, X_n) \in B,\ X_{n+1} \le x)$가 정해진다. $R_c$ 꼴의 집합은 모두 이런 꼴이다.
:::

:::hint
확률공간 $(\mathbb{R}^{n+1}, \mathscr{B}(\mathbb{R}^{n+1}), \nu_{n+1})$ 위에서 좌표들을 확률변수로 보고 [[regular-conditional-distribution-function|조건부 분포함수]]의 (2)의 (ii)를 쓰라.
:::

:::proof
$a \in \mathbb{R}^{n+1}$에 $(a_1, \dots, a_n)$을 짝짓는 함수를 $\pi_n : \mathbb{R}^{n+1} \to \mathbb{R}^n$이라 하자. 좌표는 연속함수이므로 $\pi_n$은 $\mathscr{B}(\mathbb{R}^{n+1})$과 $\mathscr{B}(\mathbb{R}^n)$에 대하여 가측이다([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (ii), (iii)을 $\nu_{n+1}$이 주어진 확률공간에서 쓴다. 가측성은 측도와 관계없다).

**(1)** (i) $[B]_n = [\pi_n^{-1}(B)]_{n+1}$이므로, $[B]_n$과 $[B']_m$은 $m$과 $n$ 가운데 큰 쪽의 번호 $N$으로 함께 $[C]_N$, $[C']_N$ 꼴로 쓸 수 있다. $\mathbb{R}^{\mathbb{N}} = [\mathbb{R}]_1$이고, $\mathbb{R}^{\mathbb{N}} - [C]_N = [\mathbb{R}^N - C]_N$, $[C]_N \cup [C']_N = [C \cup C']_N$이므로 $\mathcal{A}_\infty$는 집합대수이다. 여기서 $\mathbb{R}^1$은 $\mathbb{R}$로 읽었다. $\mathcal{H} = \sigma(X_i : i \in \mathbb{N})$이라 하면 모든 $X_i$가 $\mathcal{H}$-가측이므로 $(X_1, \dots, X_n)$은 $\mathcal{H}$와 $\mathscr{B}(\mathbb{R}^n)$에 대하여 가측이고, $\{(X_n) \in [B]_n\} = \{(X_1, \dots, X_n) \in B\} \in \mathcal{H}$이다. $\mathcal{A}_\infty$가 $\mathcal{B}_\infty$를 생성하므로 [[measurable-function|가측함수]]의 (1)에 의해 모든 $E \in \mathcal{B}_\infty$에서도 그렇다. $(a_1, \dots, a_n) \in B$인 $a$의 집합에 $(X_1, \dots, X_{n+1})$이 드는 것은 정확히 $(X_1, \dots, X_n) \in B$일 때이므로 분포의 열은 일관된다.

(ii) $n$을 고정하고 $B \in \mathscr{B}(\mathbb{R}^n)$에 $\mathcal{Q}([B]_n)$, $\mathcal{Q}'([B]_n)$을 주는 두 측도를 견주자. $R_c$ 꼴의 집합 전체는 $\mathscr{B}(\mathbb{R}^n)$을 생성하는 π-계이므로([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (i)) [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (3)에 의해 둘은 같다. 따라서 $\mathcal{Q}$와 $\mathcal{Q}'$은 $\mathcal{A}_\infty$에서 같고, $\mathcal{A}_\infty$는 집합대수여서 π-계이므로 같은 정리에 의해 $\mathcal{B}_\infty$에서 같다.

(iii) $E$에 $P((X_n) \in E)$, $P'((X'_n) \in E)$를 주는 두 함수는 (i)에 의해 $\mathcal{B}_\infty$ 위의 측도이고([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (1)) $[R_c]_n$에서 같으므로 (ii)에서 나온다.

**(2)** 먼저 (C)를 만족하는 $(X_n)$에서 $\vec{X}_n = (X_1, \dots, X_n)$의 분포를 $\theta_n$이라 하면, 모든 $B \in \mathscr{B}(\mathbb{R}^n)$과 실수 $x$에서
$$
\begin{aligned}
&P(\vec{X}_n \in B,\ X_{n+1} \le x) \\
&\quad = \mathbb{E}\bigl(F_{n+1}(\vec{X}_n, x);\ \vec{X}_n \in B\bigr) \\
&\quad = \int_B F_{n+1}(a, x)\,d\theta_n(a)
\end{aligned}
$$
이다. 첫 등호는 $\{\vec{X}_n \in B\} \in \sigma(X_1, \dots, X_n)$과 판의 조건, 둘째 등호는 변수 바꾸기이다. 이것을 (가)라 하자.

(ii) $(X_n)$, $(X'_n)$이 (C)를 만족하고 앞 $n$개의 분포를 $\theta_n$, $\theta'_n$이라 하자. $\theta_1$과 $\theta'_1$은 분포함수가 같으므로 같다([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (4)). $\theta_n = \theta'_n$이면 (가)에 의해 모든 $c \in \mathbb{R}^{n+1}$에서 $\theta_{n+1}(R_c) = \theta'_{n+1}(R_c)$이다. $R_c$는 $(a_1, \dots, a_n) \in R_{(c_1, \dots, c_n)}$이고 $a_{n+1} \le c_{n+1}$이라는 조건으로 적히기 때문이다. 따라서 $\theta_{n+1} = \theta'_{n+1}$이고([[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (5)의 (iv)), 귀납법으로 모든 $n$에서 같다.

(i) $\vec{X}_1, \vec{X}_2, \dots$는 앞의 것과 $U_{n+1}$에서 식으로 정해지므로 [[recursion-theorem|재귀 정리]]에 의해 하나로 정해진다. $\mathcal{G}_n = \sigma(U_1, \dots, U_n)$이라 하자. $X_1 = q_{F_1}(U_1)$은 $\mathcal{G}_1$-가측이고 분포함수는 $F_1$이다([[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 (1)). $X_1, \dots, X_n$이 $\mathcal{G}_n$-가측이라 하자. $\vec{X}_n$은 $\mathcal{G}_n$과 $\mathscr{B}(\mathbb{R}^n)$에 대하여 가측이고, $\sigma(U_{n+1})$과 $\mathcal{G}_n$은 독립이다([[independence-of-sigma-algebras|σ-대수의 독립]]의 (5), (6)의 (i)). [[regular-conditional-distribution-function|조건부 분포함수]]의 (5)에서 $T = \vec{X}_n$, $\mathcal{G} = \mathcal{G}_n$, $U = U_{n+1}$로 두면, $F_{n+1}(\vec{X}_n(\omega), x)$는 $\mathcal{G}_n$이 주어졌을 때 $X_{n+1}$의 조건부 분포함수이다.

실수 $x$를 고정하자. $F_{n+1}(\vec{X}_n, x)$는 $\sigma(X_1, \dots, X_n)$-가측이고 $\sigma(X_1, \dots, X_n) \subseteq \mathcal{G}_n$이므로, $\mathcal{G}_n$의 원소에서 성립하는 적분의 등식은 $\sigma(X_1, \dots, X_n)$의 원소에서도 성립한다. 곧 이것은 $\chi_{\{X_{n+1} \le x\}}$의 $\sigma(X_1, \dots, X_n)$-판이고 (C)의 $n$번째 조건이 성립한다. 또 $\vec{X}_n$과 $U_{n+1}$은 $\mathcal{G}_{n+1}$에 대하여 가측이므로 $(\vec{X}_n, U_{n+1})$도 그렇고([[product-measure|곱 σ-대수와 곱측도]]의 (3)) $Q_{F_{n+1}}$이 가측이므로 $X_{n+1}$은 $\mathcal{G}_{n+1}$-가측이다. 귀납법으로 모든 $n$에서 성립한다.

(iii) $K(x)$를 $x < 0$에서 $0$, $0 \le x \le 1$에서 $x$, $x > 1$에서 $1$이라 하면 $K$는 분포함수이다. (L)이 성립하므로 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]의 (3)에 의해 $([0, 1), \mathscr{B}([0, 1)), \lambda)$ 위에 분포함수가 모두 $K$인 독립인 확률변수열 $(Y_n)$이 있다. $0 \le Y_n < 1$이면 $U_n = Y_n$, 아니면 $U_n = 0$으로 두자. [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (3)의 (iii)에 의해 $0 \le x \le 1$에서 $P(Y_n < x) = x$이므로 $P(0 \le Y_n < 1) = 1$이고 $P(U_n < x) = x$이다. 곧 $U_n$은 고르다. $U_n$은 $Y_n$의 보렐 가측함수여서 $\sigma(U_n) \subseteq \sigma(Y_n)$이므로 $(U_n)$은 독립이다([[independence-of-sigma-algebras|σ-대수의 독립]]의 (1), (6)의 (ii)). 이제 (i)을 쓴다.

**(3)** (i) 확률공간 $(\mathbb{R}^{n+1}, \mathscr{B}(\mathbb{R}^{n+1}), \nu_{n+1})$ 위에서 앞 $n$개의 좌표를 묶은 $\pi_n$과 마지막 좌표 $Z(a) = a_{n+1}$에 [[regular-conditional-distribution-function|조건부 분포함수]]의 (2)의 (ii)를 쓰자. 일관성에 의해 $\pi_n$의 분포는 $\nu_n$이므로, $\nu_{n+1}$로 정해지는 분포함수의 가측인 족 $F_{n+1}$이 있어 모든 $B \in \mathscr{B}(\mathbb{R}^n)$과 실수 $x$에서
$$
\begin{aligned}
&\nu_{n+1}(\{a : \pi_n(a) \in B,\ a_{n+1} \le x\}) \\
&\quad = \int_B F_{n+1}(a, x)\,d\nu_n(a)
\end{aligned}
$$
이다. 이것을 (나)라 하자. $F_{n+1}$은 $n$마다 식으로 하나씩 정해지므로 열 $(F_{n+1})$이 정해진다. $F_1$은 확률공간 $(\mathbb{R}^1, \mathscr{B}(\mathbb{R}^1), \nu_1)$ 위의 좌표의 분포함수라 하자.

(2)의 (iii)에서 얻는 $(X_n)$을 잡고 $\vec{X}_n$의 분포를 $\theta_n$이라 하자. $\theta_1$과 $\nu_1$은 분포함수가 같으므로 같다. $\theta_n = \nu_n$이면 (가)와 (나)의 오른쪽이 같으므로 모든 $c \in \mathbb{R}^{n+1}$에서 $\theta_{n+1}(R_c) = \nu_{n+1}(R_c)$이고, $R_c$ 꼴의 집합 전체는 $\mathscr{B}(\mathbb{R}^{n+1})$을 생성하는 π-계이므로 $\theta_{n+1} = \nu_{n+1}$이다. 귀납법으로 모든 $n$에서 $\theta_n = \nu_n$이다.

(ii) (i)의 $(X_n)$에서 $\mathcal{Q}(E) = \lambda((X_n) \in E)$로 두면 (1)의 (i)에 의해 정해지는 $\mathcal{B}_\infty$ 위의 측도이고 $\mathcal{Q}([B]_n) = \nu_n(B)$이다. 조건을 만족하는 측도는 전체의 측도가 $\nu_1(\mathbb{R}^1) = 1$이므로 (1)의 (ii)에 의해 하나뿐이다.

**(4)** $\beta_n$은 모든 좌표가 $0$이거나 $1$인 $2^n$개의 점 $e$에 걸친 $2^{-n}\delta_e$의 합이므로 측도이고([[measure-examples|측도의 예]]의 (2), (5)의 (iii)) $\beta_n(\mathbb{R}^n) = 1$이다. $(a_1, \dots, a_n) = e$이고 마지막 좌표가 $0$이거나 $1$인 $a$는 두 개이므로 $k_{n+1}(\pi_n^{-1}(B)) = 2k_n(B)$이고 $(\beta_n)$은 일관된다.

(a)에서 (b)는 (3)의 (i)이고, (b)에서 (c)는 $\nu_n = \beta_n$으로 둔 것이다. (c)의 $(X_n)$이 있다고 하자. $X_n(\omega) = 1$이면 $d_n(\omega) = 1$, 아니면 $d_n(\omega) = 0$으로 두자. $B_1, \dots, B_n$이 보렐 집합이면, 확률이 $1$인 사건에서 $X_1, \dots, X_n$의 값이 모두 $0$이거나 $1$이고 그때 $d_i = X_i$이므로
$$
\begin{aligned}
&P(d_1 \in B_1, \dots, d_n \in B_n) \\
&\quad = \frac{|B_1 \cap \{0, 1\}|}{2} \cdots \frac{|B_n \cap \{0, 1\}|}{2}
\end{aligned}
$$
이다. 한 번호 $i$만 남기고 나머지를 $\mathbb{R}$로 두면 $P(d_i \in B_i) = |B_i \cap \{0, 1\}|/2$이다. 따라서 $(d_n)$은 독립이고([[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)) $P(d_n = 1) = 1/2$이므로 공정한 동전의 열이다. [[coin-tosses-and-uniform-measure|무한 번의 동전 던지기와 고른 확률변수]]의 (3)에 의해 (L)이 성립한다.
:::

## 예시와 반례

:::example[차례로 줄어드는 구간에서 고르기]
$F_1$을 $[0, 1)$에서 고른 확률변수의 분포함수라 하고, $a \in \mathbb{R}^n$에서 $a_n > 0$이면 $F_{n+1}(a, x)$를 $x < 0$에서 $0$, $0 \le x < a_n$에서 $x/a_n$, $x \ge a_n$에서 $1$로, $a_n \le 0$이면 $x < 0$에서 $0$, $x \ge 0$에서 $1$로 정합시다. $x$를 고정하면 $a_n$의 보렐 가측함수이므로 분포함수의 가측인 족입니다. (2)의 (i)의 $(X_n)$에서는 앞의 값이 $a_n > 0$일 때 다음 값이 $0$과 $a_n$ 사이에서 고릅니다.

$0 < u < 1$이고 $a_n > 0$이면 $Q_{F_{n+1}}(a, u) = a_n u$이고 $X_1 = U_1$이므로, 모든 $U_i$가 $0$이 아닌 확률 $1$의 사건에서 $X_n = U_1 U_2 \cdots U_n$입니다. $\mathbb{E}(U_i) = 1/2$이므로 [[expectation-of-independent-products|독립인 확률변수의 곱의 기댓값]]에 의해 $\mathbb{E}(X_n) = 2^{-n}$입니다. 앞 $n$개의 분포를 한 번에 식으로 적지 않아도 한 걸음의 규칙만으로 열이 만들어집니다.
:::

:::example[가정 없이 확장되는 일관된 열]
$\mathbb{N}$ 위에서 $P(\{i\}) = 2^{-i}$인 이산 확률공간을 잡고, $i = n$이면 $X_n(i) = 1$, 아니면 $X_n(i) = 0$이라 합시다. $(X_1, \dots, X_n)$은 확률 $2^{-i}$($i \le n$)으로 $i$번째 좌표만 $1$인 점이고, 확률 $2^{-n}$으로 영벡터입니다. 이 분포들은 일관되고, $E$에 $P((X_n) \in E)$를 주는 측도가 $\mathcal{B}_\infty$로의 확장입니다. 점이 가산 개인 확률공간 위에서 만들었으므로 (L)을 쓰지 않았습니다. (4)는 모든 일관된 열을 확장하려면 (L)이 필요하다는 것이지, 열 하나하나마다 (L)이 필요하다는 것이 아닙니다.
:::

:::counterexample[두 개씩의 분포만 맞춘 경우]
세 확률변수 $X_1$, $X_2$, $X_3$에서 번호가 다른 두 개를 잡을 때마다 그 분포가 $(1, -1)$과 $(-1, 1)$을 확률 $1/2$씩으로 갖기를 바란다고 합시다. 두 개씩의 분포에서 하나를 잊으면 어느 쪽이든 $1$과 $-1$을 확률 $1/2$씩으로 갖는 분포가 나오므로, 한 개씩은 서로 맞습니다. 그러나 이런 확률변수는 없습니다. 거의 확실히 $X_1 = -X_2$, $X_2 = -X_3$이므로 $X_1 = X_3$인데, $X_1 = -X_3$이기도 해서 거의 확실히 $X_1 = 0$이 되기 때문입니다. 일관성은 두 개씩이 아니라 앞 $n$개 전체의 분포 $\nu_n$을 주고 따지는 조건입니다.
:::

## 확인 질문

:::check[자연수 $n$마다 $\nu_n$이 한 좌표만 $1$이고 나머지가 $0$인 $\mathbb{R}^n$의 점 $n$개에 확률을 $1/n$씩 주면 일관된 분포의 열인가?]
아닙니다. $\nu_1$은 $1$에 확률 $1$을 줍니다. $\nu_2$는 $(1, 0)$과 $(0, 1)$에 $1/2$씩을 주므로 둘째 좌표를 잊으면 $1$과 $0$에 $1/2$씩을 줍니다. 둘이 다르므로 앞 $n$개의 분포가 모두 $\nu_n$인 확률변수열은 어떤 확률공간에도 없습니다.
:::

:::check[두 확률변수열에서 모든 $n$에 대하여 $X_n$과 $X'_n$의 분포가 같으면 (1)의 (iii)의 결론이 성립하는가?]
성립하지 않을 수 있습니다. $(X_n)$을 공정한 동전의 열이라 하고 모든 $n$에서 $X'_n = X_1$이라 하면 하나씩의 분포는 모두 같습니다. 그런데 $E = \{x : x_1 = x_2\}$에서 $P((X_n) \in E) = 1/2$이고 $P((X'_n) \in E) = 1$입니다. (1)의 (iii)은 앞 $n$개를 묶은 분포가 같다고 가정합니다.
:::
