---
title: 대칭화 부등식
title_en: The Symmetrization Inequality
aliases: [대칭화, 유령 표본, symmetrization, ghost sample]
kind: theorem
field: statistics
msc: ["60E15", "68Q32"]
level: undergrad
summary: "함수류의 모든 함수에서 참 평균과 표본평균의 차를 한꺼번에 보았을 때 가장 큰 차의 기댓값은 라데마허 복잡도의 두 배 이하이다. 같은 길이의 표본을 하나 더 뽑아 참 평균을 대신하고, 두 표본의 짝을 마음대로 맞바꾸어도 확률이 그대로라는 것을 쓴다."
requires: [supervised-learning-problem, rademacher-complexity, upper-bound-and-supremum, linearity-of-expectation]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.8절 Rademacher complexity, Step 3 (symmetrization), 식 (210)–(217), p. 68–69"
    checked: original
    note: "(1)과 (2)는 각각 식 (213)과 (217)에 해당한다. 출처는 부호를 독립인 확률변수로 넣고, 이 항목은 부호마다 두 표본의 짝을 바꾸는 전단사를 써서 유한 개의 부호에서 평균한다."
  - ref: ma-machine-learning-theory-notes
    loc: "4장 Generalization Bounds via Uniform Convergence, Theorem 4.13, p. 31; 식 (4.48)–(4.51), p. 31–32; 증명 식 (4.59)–(4.66), p. 32–33"
    checked: original
    note: "표본평균에서 참 평균을 뺀 차에 대한 꼴이고, (2)의 둘째 부등식에 해당한다. 참 평균에서 표본평균을 뺀 차의 부등식은 식 (4.48)–(4.51)에서 함수의 부호를 바꾸어 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$Z = X \times Y$, 자료분포 $\mu$와 그 표본공간 $T$, 표본 $s = (z_1, \dots, z_n)$, 이어 붙인 표본 $(s, s')$, $T^n$, $\mathbb{E}_\mu$, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $\mathfrak{R}_{\mu, n}(F)$는 [[rademacher-complexity|라데마허 복잡도]]의 것이며, 상한은 [[upper-bound-and-supremum|상계와 상한]]의 것이다.

$n$은 자연수, $\mu$는 $Z$ 위의 자료분포이다. $a \le b$가 실수이고, $F$는 $Z$에서 $\mathbb{R}$로의 함수의 공집합이 아닌 집합으로서 모든 $f \in F$와 $z \in T$에서 $a \le f(z) \le b$라 하자. $f \in F$와 $s \in T^n$에 대하여
$$
\mathbb{E}_s(f) = \frac1n \sum_{i=1}^{n} f(z_i)
$$
를 표본 $s$에서의 $f$의 **표본평균**이라 한다. 표본평균과 $\mathbb{E}_\mu(f)$는 모두 $[a, b]$에 들므로, $s$에서의 값이
$$
\begin{aligned}
\Phi_F(s) &= \sup_{f \in F} \bigl(\mathbb{E}_\mu(f) - \mathbb{E}_s(f)\bigr), \\
\Psi_F(s) &= \sup_{f \in F} \bigl(\mathbb{E}_s(f) - \mathbb{E}_\mu(f)\bigr)
\end{aligned}
$$
인 두 함수는 $T^n$에서 실숫값으로 정해지고 절댓값이 $b - a$ 이하이다.

1. (표본을 하나 더 뽑기) $(s, s') \in T^{2n}$에서의 값이 $\sup_{f \in F} (\mathbb{E}_{s'}(f) - \mathbb{E}_s(f))$인 함수를 $D_F$라 하면 $\mathbb{E}_{\mu^n}(\Phi_F) \le \mathbb{E}_{\mu^{2n}}(D_F)$이다.
2. (**대칭화 부등식**, symmetrization inequality)
   $$
   \begin{aligned}
   \mathbb{E}_{\mu^n}(\Phi_F) &\le 2\,\mathfrak{R}_{\mu, n}(F), \\
   \mathbb{E}_{\mu^n}(\Psi_F) &\le 2\,\mathfrak{R}_{\mu, n}(F)
   \end{aligned}
   $$
   이다.
:::

:::english
$Z = X \times Y$, data distributions $\mu$ with sample space $T$, samples $s = (z_1, \dots, z_n)$, joined samples $(s, s')$, $T^n$, $\mathbb{E}_\mu$ and $\mathbb{E}_{\mu^n}$ are as in the definition of the supervised learning problem; $\mathfrak{R}_{\mu, n}(F)$ is the Rademacher complexity; suprema are as defined earlier.

Let $n$ be a natural number and $\mu$ a data distribution on $Z$. Let $a \le b$ be real numbers and $F$ a nonempty set of functions from $Z$ to $\mathbb{R}$ with $a \le f(z) \le b$ for all $f \in F$ and $z \in T$. For $f \in F$ and $s \in T^n$,
$$
\mathbb{E}_s(f) = \frac1n \sum_{i=1}^{n} f(z_i)
$$
is the **sample mean** of $f$ on $s$. Sample means and $\mathbb{E}_\mu(f)$ lie in $[a, b]$, so the two functions with values
$$
\begin{aligned}
\Phi_F(s) &= \sup_{f \in F} \bigl(\mathbb{E}_\mu(f) - \mathbb{E}_s(f)\bigr), \\
\Psi_F(s) &= \sup_{f \in F} \bigl(\mathbb{E}_s(f) - \mathbb{E}_\mu(f)\bigr)
\end{aligned}
$$
at $s$ are real-valued on $T^n$ and have absolute value at most $b - a$.

1. (Drawing a second sample) If $D_F$ is the function whose value at $(s, s') \in T^{2n}$ is $\sup_{f \in F} (\mathbb{E}_{s'}(f) - \mathbb{E}_s(f))$, then $\mathbb{E}_{\mu^n}(\Phi_F) \le \mathbb{E}_{\mu^{2n}}(D_F)$.
2. (**Symmetrization inequality**)
   $$
   \begin{aligned}
   \mathbb{E}_{\mu^n}(\Phi_F) &\le 2\,\mathfrak{R}_{\mu, n}(F), \\
   \mathbb{E}_{\mu^n}(\Psi_F) &\le 2\,\mathfrak{R}_{\mu, n}(F) .
   \end{aligned}
   $$
:::

## 직관

새 저울이 맞는지 알고 싶은데 참 무게를 모른다고 합시다. 참 무게 대신 똑같은 저울을 하나 더 사서 둘을 견줄 수 있습니다. 두 저울이 늘 비슷한 값을 낸다면 첫 저울도 참값에서 멀지 않을 것입니다. 대칭화의 첫걸음이 이것입니다. 모르는 평균 $\mathbb{E}_\mu(f)$ 대신, 같은 분포에서 새로 뽑은 표본의 평균을 씁니다. 이 둘째 표본은 실제로 뽑는 것이 아니라 증명에서만 쓰므로 유령 표본이라고도 부릅니다.

둘째 걸음은 두 표본이 똑같은 자격을 갖는다는 것입니다. 첫 표본의 $i$번째 자료점과 둘째 표본의 $i$번째 자료점을 맞바꾸어도 확률은 그대로입니다. 바꾸면 차 $f(z'_i) - f(z_i)$의 부호만 바뀝니다. 그러니 자리마다 부호를 마음대로 붙여도 평균은 같고, 모든 부호에서 평균하면 라데마허 복잡도가 나타납니다. 표본이 둘이므로 두 배가 됩니다.

이렇게 얻은 오른쪽에는 모르는 수 $\mathbb{E}_\mu(f)$가 없습니다. 표본의 점 위에서 함수들이 부호에 얼마나 잘 맞추는지만 남습니다.

## 증명

:::idea
참 평균을 둘째 표본의 평균의 기댓값으로 바꾸고 상한을 기댓값 안으로 넣는다. 그다음 두 표본의 같은 자리를 맞바꾸는 전단사마다 기댓값이 같음을 써서 부호를 넣는다.
:::

:::hint
$s$를 정하면 $\mathbb{E}_\mu(f) - \mathbb{E}_s(f)$는 $s'$에서의 값이 $\mathbb{E}_{s'}(f) - \mathbb{E}_s(f)$인 함수의 기댓값이다. 이 값은 $f$마다 상한 이하이다.
:::

:::hint
부호 $\sigma$를 정하고 $\sigma_i = -1$인 자리 $i$에서만 $z_i$와 $z'_i$를 맞바꾼다. 합 $\sum_i (f(z'_i) - f(z_i))$는 어떻게 바뀌는가?
:::

:::hint
상한 안의 합을 $\sigma_if(z'_i)$의 합과 $-\sigma_if(z_i)$의 합으로 나눈다.
:::

:::proof
$\mathbb{E}_{s'}(f)$와 $\mathbb{E}_s(f)$는 $[a, b]$에 들므로 $|D_F| \le b - a$이다.

**(1)** $s \in T^n$과 $f \in F$를 정하자. [[supervised-learning-problem|학습 문제와 위험]]의 (5)의 (ii)와 [[linearity-of-expectation|기댓값의 선형성]]에 의해, $s' \in T^n$에서의 값이 $\mathbb{E}_{s'}(f) - \mathbb{E}_s(f)$인 함수의 기댓값은 $\mathbb{E}_\mu(f) - \mathbb{E}_s(f)$이다. 이 값은 $D_F((s, s'))$ 이하이므로 단조성에 의해
$$
\mathbb{E}_\mu(f) - \mathbb{E}_s(f) \le \mathbb{E}_{\mu^n}(D_F((s, \cdot)))
$$
이다. 오른쪽은 $f$와 무관하므로 $\Phi_F(s)$도 오른쪽 이하이다. $s$에서 평균하면 학습 문제와 위험의 (5)의 (iii)에 의해 오른쪽은 $\mathbb{E}_{\mu^{2n}}(D_F)$가 된다.

**(2)** $\sigma \in \{-1, 1\}^n$을 정하자. $\{1, \dots, 2n\}$에서 자신으로의 함수 $\pi_\sigma$를, $\sigma_i = -1$이면 $i$와 $n + i$를 맞바꾸고 $\sigma_i = 1$이면 둘을 그대로 두는 것으로 정한다. $\pi_\sigma$는 두 번 하면 항등함수이므로 전단사이다. $(s, s') \circ \pi_\sigma$에서 $f(z'_i) - f(z_i)$는 $\sigma_i(f(z'_i) - f(z_i))$로 바뀌므로
$$
\begin{aligned}
&D_F((s, s') \circ \pi_\sigma) \\
&\quad = \sup_{f \in F} \frac1n \sum_{i=1}^{n} \sigma_i(f(z'_i) - f(z_i)) \\
&\quad \le \sup_{f \in F} \frac1n \sum_{i=1}^{n} \sigma_if(z'_i) \\
&\qquad + \sup_{f \in F} \frac1n \sum_{i=1}^{n} (-\sigma_i)f(z_i)
\end{aligned}
$$
이다. 학습 문제와 위험의 (5)의 (iv)에 의해 왼쪽의 기댓값은 $\sigma$와 무관하게 $\mathbb{E}_{\mu^{2n}}(D_F)$이다. 오른쪽을 모든 $\sigma$에서 평균하면 첫째 항은 $\mathfrak{R}_{s'}(F)$가 되고, $\sigma$를 $-\sigma$로 보내는 것이 전단사이므로 둘째 항은 $\mathfrak{R}_s(F)$가 된다. 따라서
$$
\begin{aligned}
&\mathbb{E}_{\mu^{2n}}(D_F) \\
&\quad \le \mathbb{E}_{\mu^{2n}}\bigl(\mathfrak{R}_{s'}(F) + \mathfrak{R}_s(F)\bigr) \\
&\quad = 2\,\mathfrak{R}_{\mu, n}(F)
\end{aligned}
$$
이다. 마지막 등식은 $s$에만 달린 함수와 $s'$에만 달린 함수에 학습 문제와 위험의 (5)의 (iii)을 쓴 것이다. (1)과 합치면 첫째 부등식이 된다.

$-F = \{-f : f \in F\}$라 하면 그 함수의 값은 $T$에서 $[-b, -a]$에 들고 $\Psi_F = \Phi_{-F}$이다. 첫째 부등식을 $-F$에 쓰고, [[rademacher-complexity|라데마허 복잡도]]의 (3)에서 $c = -1$로 두어 $\mathfrak{R}_{\mu, n}(-F) = \mathfrak{R}_{\mu, n}(F)$를 쓰면 둘째 부등식을 얻는다.
:::

## 예시와 반례

:::example[함수가 하나뿐일 때]
$F = \{f\}$이면 $\Phi_F(s) = \mathbb{E}_\mu(f) - \mathbb{E}_s(f)$이고 그 기댓값은 $0$입니다. 오른쪽도 $0$이므로 등호가 성립합니다.
:::

:::example[두 함수에서 양변을 셈하기]
$n = 1$이고 $T$가 두 점 $p$, $q$로 되어 있으며 $\mu(p) = \mu(q) = \tfrac12$라 합시다. $f(p) = 1$, $f(q) = 0$, $g(p) = 0$, $g(q) = 1$이고 $F = \{f, g\}$이면 참 평균은 둘 다 $\tfrac12$입니다. $s = (p)$에서 차는 $f$에서 $-\tfrac12$, $g$에서 $\tfrac12$이므로 $\Phi_F(s) = \tfrac12$이고, $s = (q)$에서도 그렇습니다. 그래서 왼쪽은 $\tfrac12$입니다. 한편 어느 점에서나 두 함수의 값은 $0$과 $1$이므로 $\mathfrak{R}_s(F)$는 $\sigma = 1$일 때의 $1$과 $\sigma = -1$일 때의 $0$의 평균 $\tfrac12$이고, 오른쪽은 $1$입니다.
:::

:::counterexample[기댓값의 부등식은 표본마다의 부등식이 아니다]
모든 $s$에서 $\Phi_F(s) \le 2\,\mathfrak{R}_{\mu, n}(F)$라고 읽으면 안 됩니다. $F$가 함수 하나 $f$로 되어 있으면 오른쪽은 $0$입니다. 그러나 확률이 양수인 두 점에서 $f$의 값이 다르면, 그런 점 가운데 $f$의 값이 $\mathbb{E}_\mu(f)$보다 작은 것만 뽑힌 표본에서 $\mathbb{E}_\mu(f) - \mathbb{E}_s(f) > 0$입니다. 표본마다의 말로 바꾸려면 $\Phi_F$가 그 기댓값 가까이에 모인다는 것이 따로 필요합니다.
:::

## 확인 질문

:::check[(1)의 부등식에서 등호가 아닐 수 있는 까닭은 무엇인가?]
왼쪽은 $s$를 보고 함수 하나를 고른 뒤 $s'$에서 평균한 값의 상한이고, 오른쪽은 $s'$까지 보고 함수를 고릅니다. 더 많이 보고 고르는 쪽이 작을 수는 없습니다. 위의 두 함수의 예에서 왼쪽은 $\tfrac12$이고, $D_F$는 $s \ne s'$일 때 $1$, $s = s'$일 때 $0$이므로 오른쪽도 $\tfrac12$입니다. 이 예에서는 우연히 등호가 성립합니다.
:::

:::check[증명에서 $s$와 $s'$의 길이를 서로 다르게 잡으면 어디가 통하지 않는가?]
(1)은 통하지만 (2)의 맞바꾸기가 통하지 않습니다. 자리마다 짝이 있어야 $z_i$와 $z'_i$를 바꾸어 부호를 넣을 수 있습니다.
:::
