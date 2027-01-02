---
title: 데 피네티의 정리
title_en: "de Finetti's Theorem"
aliases: ["데 피네티의 표현 정리", "교환가능한 열의 표현", "교환가능 σ-대수가 주어졌을 때의 조건부 독립", "de Finetti representation theorem", "conditionally i.i.d. sequences"]
kind: theorem
field: probability
msc: ["60G09", "60E05", "62A01"]
level: grad
summary: "교환가능한 확률변수열이 평균의 극한을 알고 나면 독립이고 같은 분포를 갖는 열처럼 행동한다는 것을 증명한다. 결합분포를 조건부 분포함수의 곱의 평균으로 적고, 0과 1만 갖는 열에서는 성공 확률의 분포 하나로 모든 확률이 정해진다는 것과 그 역을 보인다."
requires: [probability-space, law-of-a-random-variable, kolmogorov-extension-theorem, hewitt-savage-zero-one-law, exchangeable-strong-law, conditional-expectation-given-a-sigma-algebra, properties-of-conditional-expectation, lp-seminorm-on-a-probability-space, regular-conditional-distribution-function, measure-extension-theorem, independence-of-sigma-algebras, dominated-convergence-theorem-for-integrals, operations-on-measurable-functions, rationals-are-countable, weierstrass-approximation-theorem, polya-urn]
proof: full
sources:
  - ref: potaptchik-roy-schrittesser-de-finetti
    loc: "1절 Theorem 1.1 (p.1), Theorem 1.3 (p.3), 2절의 그 증명 (p.4–6)"
    checked: original
    note: "Theorem 1.1 은 실수값 열에서 교환가능, 조건부 독립이고 같은 분포, 그런 열의 섞음이 같은 말이라는 정리를 증명 없이 적은 것이다. Theorem 1.3 의 증명은 평균 m 개의 곱을 번호 m 개의 묶음에 관한 합으로 펼치고 번호가 겹치는 항을 버리는데, 이 항목의 (1)의 증명이 그 생각을 따른다. 출처는 조건부 분포를 측도로 된 것으로 놓는다. 이 항목은 평균의 극한으로 만든 조건부 분포함수로 적고, 측도로 적는 꼴은 조건 (L)을 가정한 (5)에 따로 둔다."
  - ref: berestycki-coalescent
    loc: "1.1절 Theorem 1.1 의 증명 (p.10–11), 1.3절 Theorem 1.5 의 증명 (p.18–19)"
    checked: original
    note: "출처는 실숫값의 무한한 교환가능 열에 무작위 확률측도가 있어 그것이 주어지면 독립이고 그 분포를 갖는다는 정리를 증명 없이 적고, 교환가능한 분할의 표현에 쓴다. p.18–19 는 폴리아 항아리에서 색의 극한 비율이 주어지면 색의 열이 그 비율을 앞면의 확률로 하는 독립인 동전 던지기라고 하며, 공이 하나씩일 때 극한이 고른 분포라고 적는다. 폴리아 항아리의 예시와 같은 대상이다."
  - ref: aistleitner-berkes-tichy-lacunary-sequences
    loc: "8절 (p.31–32)"
    checked: original
    note: "분포가 무작위 측도로 주어졌을 때 조건부로 독립이고 같은 분포를 갖는 열은 교환가능하다고 적는다. (4)의 (i)이 이 방향이다. 출처는 그런 열에서 중심극한정리와 반복로그의 법칙이 섞인 꼴로 성립한다는 것도 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간, 확률변수열, 거의 확실히는 [[probability-space|확률공간과 확률변수]]의 것이고, 같은 분포를 갖는다는 말은 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이다. 교환가능과, 평균 $\frac{1}{n}\sum_{i=1}^{n} f(X_i)$의 극한(없으면 $0$) $V_f$는 [[exchangeable-strong-law|교환가능한 열의 강법칙]]의 것이고, 교환가능 σ-대수 $\mathcal{E}_\infty$는 [[hewitt-savage-zero-one-law|휴잇–새비지의 0–1 법칙]]의 것이다. $\mathcal{G}$-판은 [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 것이고, 함수 $t : \mathbb{Q} \to \mathbb{R}$가 정하는 분포함수 $H_t$, 분포함수의 가측인 족, 조건부 분포함수는 [[regular-conditional-distribution-function|조건부 분포함수]]의 것이다. 부분 σ-대수는 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이고, 조건 (L)은 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]]의 것이다. 아래에서 $(X_n)$은 확률공간 $(\Omega, \mathcal{F}, P)$ 위의 확률변수열이고 $k$는 자연수이다. $0^0 = 1$로 둔다.

**극한 분포함수.** 실수 $x$에 대하여 $(-\infty, x]$의 지시함수를 $f$로 둔 $V_f$를 $V_x$로 쓴다. 유리수 $p$에서 $G(\omega, p) = V_p(\omega)$로 두고
$$
F_\infty(\omega, x) = H_{G(\omega, \cdot)}(x)
$$
로 정한 $F_\infty : \Omega \times \mathbb{R} \to \mathbb{R}$를 $(X_n)$의 **극한 분포함수**라 한다.

다음이 성립한다. (1), (2), (3), (5)에서 $(X_n)$은 교환가능하다.

1. (곱의 조건부 기댓값) $f_1, \dots, f_k : \mathbb{R} \to \mathbb{R}$가 유계이고 보렐 가측이면 $V_{f_1} \cdots V_{f_k}$는 $f_1(X_1) \cdots f_k(X_k)$의 $\mathcal{E}_\infty$-판이다.
2. (**데 피네티의 정리**) $F_\infty$는 $\mathcal{E}_\infty$가 주어졌을 때 $X_1$의 조건부 분포함수이다. 모든 실수 $x_1, \dots, x_k$에서 $F_\infty(\cdot, x_1) \cdots F_\infty(\cdot, x_k)$는 사건 $\{X_1 \le x_1, \dots, X_k \le x_k\}$의 지시함수의 $\mathcal{E}_\infty$-판이고, 특히
   $$
   \begin{aligned}
   &P(X_1 \le x_1, \dots, X_k \le x_k) \\
   &\quad = \mathbb{E}\bigl(F_\infty(\cdot, x_1) \cdots F_\infty(\cdot, x_k)\bigr)
   \end{aligned}
   $$
   이다.
3. ($0$과 $1$만 갖는 열) 모든 $X_n$의 값이 $0$이나 $1$이라 하자. $\frac{1}{n}\sum_{i=1}^{n} X_i$의 극한(없으면 $0$)을 $\Theta$라 하자.
   - (i) $0 \le \Theta \le 1$이고, $0$이나 $1$인 모든 $e_1, \dots, e_k$에서 $s = e_1 + \dots + e_k$로 두면
     $$
     \begin{aligned}
     &P(X_1 = e_1, \dots, X_k = e_k) \\
     &\quad = \mathbb{E}\bigl(\Theta^s(1 - \Theta)^{k-s}\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $\Theta'$이 어떤 확률공간 위의 확률변수로서 $0 \le \Theta' \le 1$이고, 모든 자연수 $k$에서 $\Theta'^k$의 기댓값이 $P(X_1 = 1, \dots, X_k = 1)$이면 $\Theta'$과 $\Theta$는 같은 분포를 갖는다.
4. (역) $\mathcal{G}$가 $\mathcal{F}$의 부분 σ-대수이고 $F$가 $(\Omega, \mathcal{G})$ 위의 분포함수의 가측인 족이라 하자.
   - (i) 모든 $k$와 모든 실수 $x_1, \dots, x_k$에서 $P(X_1 \le x_1, \dots, X_k \le x_k) = \mathbb{E}(F(\cdot, x_1) \cdots F(\cdot, x_k))$이면 $(X_n)$은 교환가능하다.
   - (ii) 모든 $k$와 모든 실수 $x_1, \dots, x_k$에서 $F(\cdot, x_1) \cdots F(\cdot, x_k)$가 $\{X_1 \le x_1, \dots, X_k \le x_k\}$의 지시함수의 $\mathcal{G}$-판이면, 거의 확실히 모든 실수 $x$에서 $F(\omega, x) = F_\infty(\omega, x)$이다.
5. (측도로 적기) (L)이 성립한다고 하고, $\mu_\omega$를 조건부 분포함수의 (6)에 의해 $F_\infty(\omega, \cdot)$이 정하는 $\mathscr{B}(\mathbb{R})$ 위의 측도라 하자. 모든 보렐 집합 $B_1, \dots, B_k$에서 $\omega$에서의 값이 $\mu_\omega(B_1) \cdots \mu_\omega(B_k)$인 함수는 $\{X_1 \in B_1, \dots, X_k \in B_k\}$의 지시함수의 $\mathcal{E}_\infty$-판이다.
:::

:::english
Let $(X_n)$ be random variables on $(\Omega, \mathcal{F}, P)$, $\mathcal{E}_\infty$ its exchangeable σ-algebra, and $V_f$ the limit of $\frac{1}{n}\sum_{i \le n} f(X_i)$ where it exists in the reals, $0$ elsewhere; $V_x$ is $V_f$ for the indicator $f$ of $(-\infty, x]$. With $G(\omega, p) = V_p(\omega)$ for rational $p$ let $F_\infty(\omega, x) = H_{G(\omega, \cdot)}(x)$, the **limiting distribution function**; here $H_t$ is the distribution function determined by $t : \mathbb{Q} \to \mathbb{R}$. Put $0^0 = 1$. In (1), (2), (3), (5) $(X_n)$ is exchangeable.

1. For bounded Borel $f_1, \dots, f_k$, the product $V_{f_1} \cdots V_{f_k}$ is an $\mathcal{E}_\infty$-version of $f_1(X_1) \cdots f_k(X_k)$.
2. (**de Finetti**) $F_\infty$ is a regular conditional distribution function of $X_1$ given $\mathcal{E}_\infty$. For all real $x_1, \dots, x_k$, $F_\infty(\cdot, x_1) \cdots F_\infty(\cdot, x_k)$ is an $\mathcal{E}_\infty$-version of the indicator of $\{X_1 \le x_1, \dots, X_k \le x_k\}$; in particular $P(X_1 \le x_1, \dots, X_k \le x_k) = \mathbb{E}(F_\infty(\cdot, x_1) \cdots F_\infty(\cdot, x_k))$.
3. Suppose every $X_n$ takes values in $\{0, 1\}$, and let $\Theta$ be the limit of $\frac{1}{n}\sum_{i \le n} X_i$ ($0$ where there is none). (i) $0 \le \Theta \le 1$, and $P(X_1 = e_1, \dots, X_k = e_k) = \mathbb{E}(\Theta^s(1 - \Theta)^{k-s})$ for $e_i \in \{0, 1\}$, $s = e_1 + \dots + e_k$. (ii) If $\Theta'$ is a random variable on some probability space with $0 \le \Theta' \le 1$ and the expectation of $\Theta'^k$ is $P(X_1 = 1, \dots, X_k = 1)$ for every $k$, then $\Theta'$ and $\Theta$ have the same law.
4. Let $\mathcal{G}$ be a sub-σ-algebra of $\mathcal{F}$ and $F$ a measurable family of distribution functions on $(\Omega, \mathcal{G})$. (i) If $P(X_1 \le x_1, \dots, X_k \le x_k) = \mathbb{E}(F(\cdot, x_1) \cdots F(\cdot, x_k))$ for all $k$ and $x_j$, then $(X_n)$ is exchangeable. (ii) If $F(\cdot, x_1) \cdots F(\cdot, x_k)$ is a $\mathcal{G}$-version of the indicator of $\{X_1 \le x_1, \dots, X_k \le x_k\}$ for all $k$ and $x_j$, then almost surely $F(\omega, x) = F_\infty(\omega, x)$ for all real $x$.
5. Suppose (L) holds and let $\mu_\omega$ be the measure on $\mathscr{B}(\mathbb{R})$ determined by $F_\infty(\omega, \cdot)$. For Borel sets $B_1, \dots, B_k$, the function with value $\mu_\omega(B_1) \cdots \mu_\omega(B_k)$ at $\omega$ is an $\mathcal{E}_\infty$-version of the indicator of $\{X_1 \in B_1, \dots, X_k \in B_k\}$.
:::

## 직관

서랍에서 동전 하나를 꺼내 끝없이 던지는 이야기를 다시 생각합시다. 꺼낸 동전의 앞면 확률 $\Theta$를 알고 나면 던진 결과는 독립입니다. $\Theta$를 모르면 결과끼리 서로 정보를 주고받지만, 그 정보는 모두 $\Theta$에 관한 것입니다. 이런 열은 교환가능합니다.

데 피네티의 정리는 거꾸로 말합니다. 번호를 바꾸어도 확률이 변하지 않는다는 것만 알면, 그 열은 반드시 이런 식으로 생긴 것입니다. 동전이나 서랍이 있다고 가정할 필요가 없습니다. 끝없이 던진 결과에서 앞면의 비율을 읽으면 그것이 $\Theta$이고, $\Theta$가 정해진 뒤에는 결과가 독립입니다. 값이 실수이면 앞면의 비율 대신 "$x$ 이하인 것의 비율"을 모든 $x$에서 읽습니다. 그것이 $F_\infty$입니다.

증명의 중심은 (1)입니다. 평균 두 개를 곱하면 모든 번호의 쌍에 걸친 평균이 됩니다. 그 가운데 번호가 서로 다른 쌍은 교환가능하므로 모두 $(X_1, X_2)$와 똑같이 행동하고, 번호가 같은 쌍은 $n^2$개 가운데 $n$개뿐이라 극한에서 사라집니다. 그래서 곱의 어림이 어림의 곱이 됩니다.

주관적 확률을 말하는 통계에서는 이 정리를 이렇게 읽습니다. 차례는 중요하지 않다는 판단만 있으면, 알지 못하는 모수와 그 모수에 대한 분포가 저절로 따라 나온다는 것입니다.

## 증명

:::idea
평균의 곱을 모든 번호의 순서쌍에 대한 합으로 펼친다. 번호가 서로 다른 항은 $\mathcal{E}_n$의 사건 위에서 모두 같은 적분을 갖고, 번호가 겹치는 항의 비율은 $0$으로 간다. 이것이 (1)이고, 지시함수에 쓰면 나머지가 나온다.
:::

:::hint
$1$ 이상 $n$ 이하인 번호의 길이 $k$인 열 $n^k$개 가운데 항이 모두 다른 것은 $n(n-1) \cdots (n-k+1)$개이다.
:::

:::hint
(3)의 (ii)에서는 $\Theta$와 $\Theta'$의 다항식의 기댓값이 모두 같다. $[0, 1]$ 위의 연속함수를 다항식으로 어림하라.
:::

:::hint
(4)의 (ii)에서는 $x$ 이하인 $X_i$의 비율과 $F(\cdot, x)$의 차의 제곱의 기댓값을 계산하라.
:::

:::proof
**(1)** 모든 $|f_j| \le K$인 실수 $K$를 잡고 $A_n^{f_j} = \frac{1}{n}\sum_{i=1}^{n} f_j(X_i)$, $Y = f_1(X_1) \cdots f_k(X_k)$라 하자. [[exchangeable-strong-law|교환가능한 열의 강법칙]]의 (3)에 의해 모든 $V_{f_j}$는 $\mathcal{E}_\infty$-가측이고 $A_n^{f_j}$는 $V_{f_j}$로 거의 확실히 수렴한다. $|V_{f_j}| \le K$이므로 곱은 적분가능하다.

$n \ge k$라 하고 $r_n = n(n-1) \cdots (n-k+1)/n^k$로 두자. 곱을 펼치면
$$
\begin{aligned}
&A_n^{f_1} \cdots A_n^{f_k} = \frac{1}{n^k} \\
&\quad \cdot \sum_{i_1=1}^{n} \cdots \sum_{i_k=1}^{n} f_1(X_{i_1}) \cdots f_k(X_{i_k})
\end{aligned}
$$
이다. $A \in \mathcal{E}_\infty$라 하자. $A \in \mathcal{E}_n$이므로 교환가능한 열의 강법칙의 (1)에 의해, $i_1, \dots, i_k$가 서로 다른 항의 $A$ 위의 적분은 모두 $\mathbb{E}(Y; A)$이다. 이런 항의 비율은 $r_n$이고 나머지 항의 절댓값은 $K^k$ 이하이므로
$$
\begin{aligned}
&\bigl|\mathbb{E}(A_n^{f_1} \cdots A_n^{f_k}; A) - r_n\,\mathbb{E}(Y; A)\bigr| \\
&\quad \le (1 - r_n)K^k
\end{aligned}
$$
이다. $r_n = \bigl(1 - \frac{1}{n}\bigr) \cdots \bigl(1 - \frac{k-1}{n}\bigr)$은 $1$로 수렴한다. 왼쪽의 첫 기댓값은 [[dominated-convergence-theorem-for-integrals|적분의 지배 수렴 정리]]의 (1)에 의해 $\mathbb{E}(V_{f_1} \cdots V_{f_k}; A)$로 수렴한다. 따라서 이것은 $\mathbb{E}(Y; A)$와 같다.

**(2)** 교환가능한 열의 강법칙의 (3)에 의해 모든 실수 $x$에서 $V_x$는 $\{X_1 \le x\}$의 지시함수의 $\mathcal{E}_\infty$-판이다. [[regular-conditional-distribution-function|조건부 분포함수]]의 (1)에 의해 $F_\infty$는 $\mathcal{E}_\infty$가 주어졌을 때 $X_1$의 조건부 분포함수이다. 그러므로 실수 $x$마다 $F_\infty(\cdot, x)$도 같은 지시함수의 판이고, [[conditional-expectation-given-a-sigma-algebra|σ-대수에 대한 조건부 기댓값]]의 (1)에 의해 거의 확실히 $F_\infty(\cdot, x) = V_x$이다. 따라서 $F_\infty(\cdot, x_1) \cdots F_\infty(\cdot, x_k)$는 거의 확실히 $V_{x_1} \cdots V_{x_k}$와 같은 $\mathcal{E}_\infty$-가측 확률변수이다. (1)을 $(-\infty, x_j]$의 지시함수들에 쓰고 같은 (1)을 다시 쓰면 둘째 주장이 나온다. $A = \Omega$로 두면 마지막 등식이다.

**(3)** (i) 평균은 $0$ 이상 $1$ 이하이므로 $0 \le \Theta \le 1$이다. 점 $1$의 지시함수를 $g_1$, 점 $0$의 지시함수를 $g_0$이라 하자. $X_i$의 값이 $0$이나 $1$이므로 $g_1(X_i) = X_i$, $g_0(X_i) = 1 - X_i$이고, 모든 점에서 $V_{g_1} = \Theta$, 거의 확실히 $V_{g_0} = 1 - \Theta$이다. $f_j = g_{e_j}$로 두고 (1)을 $A = \Omega$에서 쓰면 된다.

(ii) $\Theta'$이 있는 확률공간의 기댓값을 $\mathbb{E}'$으로 쓴다. (i)에서 모든 $e_j$를 $1$로 두면 $\mathbb{E}(\Theta^k) = P(X_1 = 1, \dots, X_k = 1) = \mathbb{E}'(\Theta'^k)$이다. 따라서 모든 다항함수 $q$에서 $\mathbb{E}(q(\Theta)) = \mathbb{E}'(q(\Theta'))$이다. $g : \mathbb{R} \to \mathbb{R}$가 유계 연속함수이고 $\varepsilon > 0$이라 하자. [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[0, 1]$에서 $|g - q| < \varepsilon$인 다항함수 $q$가 있다. $\Theta$와 $\Theta'$의 값은 $[0, 1]$에 있으므로
$$
|\mathbb{E}(g(\Theta)) - \mathbb{E}'(g(\Theta'))| \le 2\varepsilon
$$
이다. $\varepsilon$이 임의이므로 두 기댓값은 같고, [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 (4)에 의해 두 확률변수는 같은 분포를 갖는다.

**(4)** (i) $\sigma$가 $\{1, \dots, k\}$에서 자신으로 가는 전단사이고 $c \in \mathbb{R}^k$라 하자. 모든 $j$에서 $X_{\sigma(j)} \le c_j$인 것은 모든 $i$에서 $X_i \le c_{\sigma^{-1}(i)}$인 것이므로 그 확률은
$$
\begin{aligned}
&\mathbb{E}\bigl(F(\cdot, c_{\sigma^{-1}(1)}) \cdots F(\cdot, c_{\sigma^{-1}(k)})\bigr) \\
&\quad = \mathbb{E}\bigl(F(\cdot, c_1) \cdots F(\cdot, c_k)\bigr)
\end{aligned}
$$
이다. 이것은 $P(X_1 \le c_1, \dots, X_k \le c_k)$이므로 확률변수의 분포와 변수 바꾸기의 (5)에 의해 두 결합분포가 같다.

(ii) $A = \Omega$로 두면 (i)의 가정이 성립하므로 $(X_n)$은 교환가능하다. $x$를 고정하고 $Z_i = \chi_{\{X_i \le x\}}$, $\Phi = F(\cdot, x)$로 쓰자. $i$를 고정하자. 자연수 $N$에 대하여 $F(\cdot, N)^{i-1}\Phi$는 $\{X_1 \le N, \dots, X_{i-1} \le N, X_i \le x\}$의 지시함수의 $\mathcal{G}$-판이다. $N$을 크게 하면 $F(\omega, N)$은 $1$로 수렴하므로, 적분의 지배 수렴 정리에 의해 $\Phi$는 $Z_i$의 $\mathcal{G}$-판이다. $\Phi$는 유계이고 $\mathcal{G}$-가측이므로 [[properties-of-conditional-expectation|조건부 기댓값의 성질]]의 (4)에 의해 $\mathbb{E}(Z_i\Phi) = \mathbb{E}(\Phi^2)$이다. $\mathbb{E}(Z_i^2) = \mathbb{E}(Z_i) = \mathbb{E}(\Phi)$이고, $i \ne j$이면 교환가능하다는 것과 $k = 2$인 가정에 의해 $\mathbb{E}(Z_iZ_j) = \mathbb{E}(Z_1Z_2) = \mathbb{E}(\Phi^2)$이다. 그러므로 $A_n = \frac{1}{n}\sum_{i=1}^{n} Z_i$에 대하여
$$
\begin{aligned}
&\mathbb{E}\bigl((A_n - \Phi)^2\bigr) \\
&\quad = \frac{\mathbb{E}(\Phi)}{n} + \frac{n-1}{n}\,\mathbb{E}(\Phi^2) \\
&\qquad - 2\,\mathbb{E}(\Phi^2) + \mathbb{E}(\Phi^2) \\
&\quad = \frac{\mathbb{E}(\Phi) - \mathbb{E}(\Phi^2)}{n}
\end{aligned}
$$
이다. 이것은 $0$으로 수렴하므로 [[lp-seminorm-on-a-probability-space|확률공간 위의 Lᵖ 반노름]]의 (4)에 의해 $(A_n)$은 $\Phi$로 확률수렴한다. $(A_n)$은 $V_x$로 거의 확실히 수렴하므로 [[probability-space|확률공간과 확률변수]]의 (4)에 의해 거의 확실히 $F(\cdot, x) = V_x = F_\infty(\cdot, x)$이다. [[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)에 의해 거의 확실히 이것이 모든 유리수 $x$에서 함께 성립한다. 그런 $\omega$에서 두 분포함수는 실수 $x$에서의 값이 $x$보다 큰 유리수에서의 값의 하한이므로 모든 실수에서 같다.

**(5)** 조건부 분포함수의 (6)에 의해 보렐 집합 $B$마다 $\omega$에서의 값이 $\mu_\omega(B)$인 함수는 $\{X_1 \in B\}$의 지시함수의 $\mathcal{E}_\infty$-판이다. $B$의 지시함수를 $f$라 하면 $V_f$도 그러하므로 둘은 거의 확실히 같다. $B_1, \dots, B_k$의 지시함수에 (1)을 쓰면 (2)에서와 같이 결론이 나온다.
:::

## 예시와 반례

:::example[두 종류의 동전]
앞면이 나올 확률이 $1/3$인 동전과 $2/3$인 동전 가운데 하나를 확률 $1/2$씩으로 골라 끝없이 던진 결과의 열이 주어졌다고 합시다. 앞면이면 $1$, 뒷면이면 $0$으로 적으면 $\Theta$는 $1/3$과 $2/3$를 확률 $1/2$씩 갖습니다. 처음 두 번이 모두 앞면일 확률은
$$
\tfrac{1}{2} \cdot \tfrac{1}{9} + \tfrac{1}{2} \cdot \tfrac{4}{9} = \tfrac{5}{18}
$$
로, 한 번 앞면일 확률 $1/2$의 제곱 $1/4$보다 큽니다.
:::

:::example[폴리아 항아리]
[[polya-urn|폴리아 항아리]]를 빨간 공 하나, 파란 공 하나로 시작해 얻은 색의 열에서, 처음 $k$번의 색이 정해진 차례일 확률은 빨강이 $s$번이면 $s!\,(k-s)!/(k+1)!$입니다. $\Theta$가 $0$과 $1$ 사이에서 고른 분포를 가질 때의
$$
\int_0^1 \theta^s(1 - \theta)^{k-s}\,d\theta = \frac{s!\,(k-s)!}{(k+1)!}
$$
과 같습니다. 공을 더 넣는 항아리와, 앞면 확률을 고르게 뽑은 동전 하나를 던지는 일이 같은 분포를 줍니다.
:::

:::example[독립인 열]
$(X_n)$이 독립이고 모든 항의 분포함수가 $F$이면 휴잇–새비지의 0–1 법칙에 의해 거의 확실히 모든 $x$에서 $F_\infty(\omega, x) = F(x)$입니다. 섞을 것이 하나뿐인 경우입니다.
:::

:::counterexample[유한한 열에서는 성립하지 않는다]
빨간 공 두 개와 파란 공 하나가 든 상자에서 공을 돌려놓지 않고 셋을 모두 꺼냅니다. 빨강을 $1$, 파랑을 $0$으로 적으면 $(X_1, X_2, X_3)$은 번호를 어떻게 바꾸어도 분포가 같습니다. 만약 $[0, 1]$의 값을 갖는 $\Theta$로 (3)의 등식이 $k \le 2$에서 성립한다면
$$
\begin{aligned}
&\mathbb{E}(\Theta) = P(X_1 = 1) = \tfrac{2}{3}, \\
&\mathbb{E}(\Theta^2) = P(X_1 = X_2 = 1) = \tfrac{1}{3}
\end{aligned}
$$
이어야 합니다. 그러면 $\Theta$의 분산이 $1/3 - 4/9 = -1/9$가 되어 어긋납니다. 하나를 꺼내면 남은 것이 달라지므로, 정해진 비율에서 독립으로 뽑는 일의 섞음으로 적을 수 없습니다.
:::

## 확인 질문

:::check[교환가능한 열을 만들 때 $\Theta$의 분포를 아무렇게나 정해도 되는가?]
됩니다. $[0, 1]$의 값을 갖는 $\Theta$의 분포마다 $\mathbb{E}(\Theta^s(1 - \Theta)^{k-s})$로 정한 확률은 $k$가 달라져도 서로 어긋나지 않습니다. 마지막 결과가 $1$인 경우와 $0$인 경우를 더하면 $\Theta + (1 - \Theta) = 1$이 곱해지기 때문입니다. (L)이 성립하면 [[kolmogorov-extension-theorem|콜모고로프의 확장 정리]]의 (3)이 그런 열을 주고, 이 열은 교환가능합니다.
:::

:::check[앞면이 $s$번 나온 것을 본 뒤 다음도 앞면일 확률은 어떻게 적는가?]
처음 $k$번의 결과가 정해졌고 그 확률이 양수라고 합시다. (3)에 의해 이 조건부확률은 $\mathbb{E}(\Theta^{s+1}(1 - \Theta)^{k-s})$를 $\mathbb{E}(\Theta^s(1 - \Theta)^{k-s})$로 나눈 것입니다. 폴리아 항아리의 예에서는 $(s+1)/(k+2)$가 됩니다.
:::
