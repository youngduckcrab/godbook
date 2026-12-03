---
title: 합의 분산
title_en: Variance of a Sum
aliases: [분산의 덧셈, 독립인 확률변수의 합의 분산, 평균의 분산, variance of a sum, variance of sums of independent random variables, Bienaymé formula]
kind: theorem
field: probability
msc: ["60E05"]
level: undergrad
summary: 분산이 있는 확률변수들의 합의 분산은 각 분산의 합에 서로 다른 두 번호의 공분산을 두 번씩 더한 것이다. 따라서 쌍마다 상관없으면(특히 쌍마다 독립이면) 합의 분산은 분산의 합이고, n 개의 평균의 분산은 분산의 합을 n² 으로 나눈 것이어서 분산이 모두 R 이하이면 R/n 이하이다.
requires: [function, mathematical-induction, real-number-arithmetic, order-properties-of-reals, natural-numbers-are-infinite, finite-sum-of-reals, linearity-and-order-of-finite-sums, discrete-probability-space, uniform-distribution, independent-events, independence-examples, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, linearity-of-expectation, variance, covariance-and-correlation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.2절 Variance of Discrete Random Variables, Theorem 6.8 과 그 앞 문단 (p.259), Theorem 6.9 와 그 앞 문단 (p.260), 연습문제 13 (p.264), 15 (p.265), 18 (p.265–266), 20 (p.266), 26 (p.267–268); 6.3절 Continuous Random Variables, 연습문제 17 (c) (p.281); 4.1절 Discrete Conditional Probability, 연습문제 7 (p.151)
    checked: original
    note: "출처의 Theorem 6.8 (p.259)은 X, Y 가 독립일 때 V(X + Y) = V(X) + V(Y) 이고, 그 앞 문단은 V(X) ≠ 0 인 X 와 Y = −X 에서 V(X + Y) = 0 이어서 분산이 언제나 더해지지는 않는다고 적는다. 출처의 증명은 V(X + Y) 를 E(X²) + 2E(XY) + E(Y²) − a² − 2ab − b² 로 펼쳐 E(XY) = E(X)E(Y) = ab 를 쓴다. Theorem 6.9 앞 문단(p.260)은 이 증명을 귀납으로 넓히면 서로 독립인 확률변수 여럿의 합의 분산이 분산의 합이라고 적고, Theorem 6.9 는 기댓값 µ, 분산 σ² 인 독립 시행 과정 X1, …, Xn 에서 Sn = X1 + · · · + Xn, An = Sn/n 에 대해 E(Sn) = nµ, V(Sn) = nσ², σ(Sn) = σ√n, E(An) = µ, V(An) = σ²/n, σ(An) = σ/√n 이다. 이 항목의 (1)은 6.3절 연습문제 17 (c)(p.281)의 V(X + Y) = V(X) + V(Y) + 2cov(X, Y) 이다. 6.2절 연습문제 15 (p.265)는 모자 문제에서 E(Xi²) 와 i ≠ j 일 때의 E(Xi · Xj) 로 E(Sn²) 과 V(Sn) = 1 을 구하게 하는데, 합의 제곱을 두 항의 곱의 기댓값으로 펼치는 점에서 (2)와 같은 계산이다. (3)은 Theorem 6.8 과 그 귀납 확장의 독립 가정을 쌍마다 상관없다는 가정으로 바꾼 꼴이고, (4)는 Theorem 6.9 의 독립 시행 과정 가정을 쌍마다 상관없다는 가정과 기댓값·분산에 대한 가정으로 바꾼 꼴이다. 6.2절 연습문제 18 (b)(p.266)의 E((x̄ − µ)²) = σ²/n 은 (4)(iii)의 Var(S̄) = v/n 과 같은 사실이고, 연습문제 13(p.264)의 V(Wn) = n 과 연습문제 26 (b)(p.268)의 V(Tn) 도 독립인 확률변수의 합의 분산을 구한다. 확인 질문 '$X$와 $Y$가 독립이고 $\\operatorname{Var}(X) = 2$, $\\operatorname{Var}(Y) = 3$이면 $\\operatorname{Var}(2X - Y + 5)$는 얼마인가?'는 6.2절 연습문제 20(p.266)이 독립인 X1, X2 의 가중 평균 wX1 + (1 − w)X2 의 분산을 다루는 것과 같은 계산이다. 반례 '상관된 두 확률변수의 합의 분산'의 Y = 1 − X 는 출처가 Theorem 6.8 앞에서 든 Y = −X 와 같은 발상이다. 예시 '쌍마다 독립인 세 지시확률변수의 합'의 세 사건처럼 쌍마다 독립이지만 서로 독립이 아닌 세 사건을 출처 4.1절 연습문제 7 (p.151)도 다룬다(동전을 두 번 던지는 경우)."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(코시–슈바르츠 등호 조건의 경계 경우 𝔼X² = 0, 출처의 'Schwarz' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수의 합 $X + Y$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이며, $X_1 + \cdots + X_n$, $cX$, $X - Y$는 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 기댓값은 [[expectation|기댓값]]의 것이고, 분산이 있다는 것과 $\operatorname{Var}(X)$는 [[variance|분산]]의 것이며, $\operatorname{Cov}(X, Y)$, 상관없다, 쌍마다 상관없다는 [[covariance-and-correlation|공분산과 상관계수]]의 것이다. 유한 합 $\sum_{i=m}^{n}$과 빈 합, 범위에서만 정해진 항의 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $\mathbb{E}$는 그 위의 기댓값이며, $X$, $Y$와 $X_1, \dots, X_n$은 그 위의 분산이 있는 확률변수이고 $n$은 자연수이다. $S = X_1 + \cdots + X_n$으로 쓴다.

1. (두 확률변수) $X + Y$와 $X - Y$의 분산이 있고
   $$
   \begin{aligned}
   &\operatorname{Var}(X + Y) \\
   &\quad = \operatorname{Var}(X) + \operatorname{Var}(Y) \\
   &\qquad + 2\operatorname{Cov}(X, Y), \\
   &\operatorname{Var}(X - Y) \\
   &\quad = \operatorname{Var}(X) + \operatorname{Var}(Y) \\
   &\qquad - 2\operatorname{Cov}(X, Y)
   \end{aligned}
   $$
   이다. 특히 $X$와 $Y$가 상관없으면, 특히 독립이면 $\operatorname{Var}(X \pm Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$이다.
2. ($n$개의 합) $S$의 분산이 있고
   $$
   \begin{aligned}
   &\operatorname{Var}(S) = \sum_{i=1}^{n} \operatorname{Var}(X_i) \\
   &\quad + 2 \sum_{j=2}^{n} \sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j)
   \end{aligned}
   $$
   이다. 오른쪽의 둘째 합은 $2 \le j \le n$인 정수 $j$마다 정해진 항 $\sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j)$의 합이고, $n = 1$이면 빈 합이어서 $0$이다.
3. (쌍마다 상관없는 확률변수) $X_1, \dots, X_n$이 쌍마다 상관없으면
   $$
   \operatorname{Var}(S) = \sum_{i=1}^{n} \operatorname{Var}(X_i)
   $$
   이다. 특히 $X_1, \dots, X_n$이 쌍마다 독립이거나 서로 독립이면 이 등식이 성립한다.
4. (평균) $\overline{S} = \tfrac{1}{n} S$로 두면 $\overline{S}$의 분산이 있고
   $$
   \mathbb{E}(\overline{S}) = \frac{1}{n} \sum_{i=1}^{n} \mathbb{E}(X_i)
   $$
   이다. 특히 실수 $\mu$가 있어 모든 $i$에서 $\mathbb{E}(X_i) = \mu$이면 $\mathbb{E}(S) = n\mu$이고 $\mathbb{E}(\overline{S}) = \mu$이다. 이제 $X_1, \dots, X_n$이 쌍마다 상관없다고 하자.
   - (i) $\operatorname{Var}(\overline{S}) = \dfrac{1}{n^2} \displaystyle\sum_{i=1}^{n} \operatorname{Var}(X_i)$이다.
   - (ii) 실수 $R$가 있어 모든 $i$에서 $\operatorname{Var}(X_i) \le R$이면 $\operatorname{Var}(S) \le nR$이고 $\operatorname{Var}(\overline{S}) \le R/n$이다.
   - (iii) 실수 $v$가 있어 모든 $i$에서 $\operatorname{Var}(X_i) = v$이면 $\operatorname{Var}(S) = nv$이고 $\operatorname{Var}(\overline{S}) = v/n$이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces; the sum $X + Y$ of random variables is as in (4) of the entry on joint and marginal distributions; and $X_1 + \cdots + X_n$, $cX$, $X - Y$ are as in the entry on linearity of expectation. Expected values are as in the entry on expected value; having a variance and $\operatorname{Var}(X)$ are as in the entry on variance; and $\operatorname{Cov}(X, Y)$, uncorrelated, and pairwise uncorrelated are as in the entry on covariance and correlation. Finite sums $\sum_{i=m}^{n}$, empty sums, and sums of terms defined only on a range are as in the entry on finite sums of reals. Below, $(\Omega, m)$ is a discrete probability space with expected value $\mathbb{E}$, $X$, $Y$ and $X_1, \dots, X_n$ are random variables on it with variances, and $n$ is a natural number. Write $S = X_1 + \cdots + X_n$.

1. (Two random variables) $X + Y$ and $X - Y$ have variances and
   $$
   \begin{aligned}
   &\operatorname{Var}(X + Y) \\
   &\quad = \operatorname{Var}(X) + \operatorname{Var}(Y) \\
   &\qquad + 2\operatorname{Cov}(X, Y), \\
   &\operatorname{Var}(X - Y) \\
   &\quad = \operatorname{Var}(X) + \operatorname{Var}(Y) \\
   &\qquad - 2\operatorname{Cov}(X, Y).
   \end{aligned}
   $$
   In particular, if $X$ and $Y$ are uncorrelated, in particular if they are independent, then $\operatorname{Var}(X \pm Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$.
2. (Sum of $n$) $S$ has a variance and
   $$
   \begin{aligned}
   &\operatorname{Var}(S) = \sum_{i=1}^{n} \operatorname{Var}(X_i) \\
   &\quad + 2 \sum_{j=2}^{n} \sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j).
   \end{aligned}
   $$
   The second sum on the right is the sum of the terms $\sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j)$ defined for integers $2 \le j \le n$; when $n = 1$ it is the empty sum, equal to $0$.
3. (Pairwise uncorrelated random variables) If $X_1, \dots, X_n$ are pairwise uncorrelated, then
   $$
   \operatorname{Var}(S) = \sum_{i=1}^{n} \operatorname{Var}(X_i).
   $$
   In particular this holds if $X_1, \dots, X_n$ are pairwise independent or mutually independent.
4. (Average) Put $\overline{S} = \tfrac{1}{n} S$. Then $\overline{S}$ has a variance and
   $$
   \mathbb{E}(\overline{S}) = \frac{1}{n} \sum_{i=1}^{n} \mathbb{E}(X_i).
   $$
   In particular, if there is a real $\mu$ with $\mathbb{E}(X_i) = \mu$ for all $i$, then $\mathbb{E}(S) = n\mu$ and $\mathbb{E}(\overline{S}) = \mu$. Now suppose $X_1, \dots, X_n$ are pairwise uncorrelated.
   - (i) $\operatorname{Var}(\overline{S}) = \dfrac{1}{n^2} \displaystyle\sum_{i=1}^{n} \operatorname{Var}(X_i)$.
   - (ii) If there is a real $R$ with $\operatorname{Var}(X_i) \le R$ for all $i$, then $\operatorname{Var}(S) \le nR$ and $\operatorname{Var}(\overline{S}) \le R/n$.
   - (iii) If there is a real $v$ with $\operatorname{Var}(X_i) = v$ for all $i$, then $\operatorname{Var}(S) = nv$ and $\operatorname{Var}(\overline{S}) = v/n$.
:::

## 직관

기댓값은 언제나 더해지지만 분산은 그렇지 않습니다. 분산은 평균에서 벗어난 정도의 제곱의 평균이고, 두 확률변수의 벗어남을 더한 것의 제곱에는 두 벗어남의 곱이 두 번 들어가기 때문입니다. 그 곱의 기댓값이 공분산이므로, 합의 분산은 분산의 합에 공분산의 두 배를 더한 것입니다. 두 확률변수가 같은 방향으로 벗어나는 경향이 있으면(공분산이 양수) 합은 더 흩어지고, 반대 방향이면(공분산이 음수) 서로 상쇄되어 덜 흩어집니다.

$n$개를 더하면 서로 다른 두 번호의 쌍마다 공분산이 두 번씩 들어갑니다. 쌍마다 상관없으면 이 항이 모두 $0$이어서 분산이 그대로 더해집니다. 이때 필요한 것은 쌍마다의 조건뿐이고, 서로 독립일 필요는 없습니다(아래 예시).

평균 $\overline{S}$는 합을 $n$으로 나눈 것이므로 분산은 $n^2$으로 나뉩니다. 분산이 모두 어떤 수 $R$ 이하이면 분산의 합은 $nR$ 이하이므로, 평균의 분산은 $R/n$ 이하로 줄어듭니다. 같은 실험을 여러 번 되풀이해 평균을 내면 평균이 기댓값 근처에 모인다는 것을 분산으로 잰 꼴입니다.

## 증명

:::idea
분산을 자기 자신과의 공분산으로 보고 공분산의 쌍선형성으로 펼친다. $n$개의 합은 끝항을 하나씩 떼는 귀납으로 한다.
:::

:::proof
[[covariance-and-correlation|공분산과 상관계수]]의 번호를 "공분산의 (3)"처럼, [[variance|분산]]의 번호를 "분산의 (3)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼, [[finite-sum-of-reals|실수의 유한 합]]의 번호를 "유한 합의 (3)"처럼, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 번호를 "합의 선형성의 (1)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다. $\omega$에서의 값이 같은 두 확률변수는 같은 함수이므로, $X + Y$는 $1 \cdot X + 1 \cdot Y + 0$과, $X - Y$는 $1 \cdot X + (-1) \cdot Y + 0$과 같은 확률변수이다.

**1의 증명.** 공분산의 (1)의 (ii)에 의해 $X + Y$와 $X - Y$의 분산이 있다. $\varepsilon \in \{1, -1\}$이라 하고 $W = X + \varepsilon Y$($= 1 \cdot X + \varepsilon Y + 0$)로 두자. 공분산의 (3)의 (i)과 (ii)에 의해
$$
\begin{aligned}
&\operatorname{Var}(W) = \operatorname{Cov}(W, W) \\
&= \operatorname{Cov}(X, W) + \varepsilon \operatorname{Cov}(Y, W) \\
&= \operatorname{Cov}(X, X) + \varepsilon \operatorname{Cov}(X, Y) \\
&\quad + \varepsilon \operatorname{Cov}(Y, X) \\
&\quad + \varepsilon^2 \operatorname{Cov}(Y, Y)
\end{aligned}
$$
이다. 공분산의 (3)의 (i)에 의해 $\operatorname{Cov}(X, X) = \operatorname{Var}(X)$, $\operatorname{Cov}(Y, Y) = \operatorname{Var}(Y)$, $\operatorname{Cov}(Y, X) = \operatorname{Cov}(X, Y)$이고 $\varepsilon^2 = 1$이므로 $\operatorname{Var}(W) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\varepsilon \operatorname{Cov}(X, Y)$이다. $\varepsilon = 1$, $\varepsilon = -1$로 두면 두 등식이 나온다. $X$와 $Y$가 상관없으면 $\operatorname{Cov}(X, Y) = 0$이므로 마지막 문장이 나오고, 독립이면 공분산의 (4)에 의해 상관없다.

**2의 증명.** $k$가 $1 \le k \le n$인 정수일 때 $S_k = X_1 + \cdots + X_k$로 두고,
$$
D_k = \sum_{j=2}^{k} \sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j)
$$
로 둔다($2 \le j \le k$인 $j$마다 정해진 항의 합). 명제 $R_k$를 "$S_k$의 분산이 있고 $\operatorname{Var}(S_k) = \sum_{i=1}^{k} \operatorname{Var}(X_i) + 2D_k$이다"라 하고, $1 \le k \le n$인 $k$에 대해 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$k = 1$: 유한 합의 정의에 의해 $\omega$마다 $S_1(\omega) = \sum_{i=1}^{1} X_i(\omega) = X_1(\omega)$(유한 합의 (2))이므로 $S_1 = X_1$이고 분산이 있다. 유한 합의 (2)에 의해 $\sum_{i=1}^{1} \operatorname{Var}(X_i) = \operatorname{Var}(X_1)$이고 $D_1$은 빈 합이어서 $0$이다. 따라서 $R_1$이 성립한다.

$1 \le k < n$이고 $R_k$가 성립한다고 하자. 유한 합의 (3)에 의해 $\omega$마다 $S_{k+1}(\omega) = S_k(\omega) + X_{k+1}(\omega)$이므로 $S_{k+1} = S_k + X_{k+1}$이다. $S_k$와 $X_{k+1}$의 분산이 있으므로 (1)에 의해 $S_{k+1}$의 분산이 있고
$$
\begin{aligned}
\operatorname{Var}(S_{k+1}) &= \operatorname{Var}(S_k) + \operatorname{Var}(X_{k+1}) \\
&\quad + 2\operatorname{Cov}(S_k, X_{k+1})
\end{aligned}
$$
이다. 공분산의 (3)의 (iii)을 $Z = X_{k+1}$로 쓰면 $\operatorname{Cov}(S_k, X_{k+1}) = \sum_{i=1}^{k} \operatorname{Cov}(X_i, X_{k+1})$이다. 이것은 $D_{k+1}$의 합에서 $j = k + 1$번째 항이므로, 유한 합의 (3)(범위에서만 정해진 항의 합으로 쓴 것, 합의 선형성의 (8))에 의해 $D_{k+1} = D_k + \operatorname{Cov}(S_k, X_{k+1})$이다. 또 유한 합의 (3)에 의해 $\sum_{i=1}^{k+1} \operatorname{Var}(X_i) = \sum_{i=1}^{k} \operatorname{Var}(X_i) + \operatorname{Var}(X_{k+1})$이다. 이것들과 $R_k$를 위 식에 넣으면
$$
\begin{aligned}
\operatorname{Var}(S_{k+1}) &= \sum_{i=1}^{k+1} \operatorname{Var}(X_i) \\
&\quad + 2D_{k+1}
\end{aligned}
$$
이고 $R_{k+1}$이 성립한다. 귀납법에 의해 $R_n$이 성립하고, $S_n = S$이므로 (2)가 나온다.

**3의 증명.** 쌍마다 상관없으면 $2 \le j \le n$이고 $1 \le i \le j - 1$인 모든 $i$, $j$에서 $i \ne j$이므로 $\operatorname{Cov}(X_i, X_j) = 0$이다. 합의 선형성의 (2)에 의해 $j$마다 $\sum_{i=1}^{j-1} \operatorname{Cov}(X_i, X_j) = (j - 1) \cdot 0 = 0$이고, 다시 같은 (2)에 의해 (2)의 둘째 합은 $0$이다. 따라서 (3)의 등식이 나온다. 쌍마다 독립이거나 서로 독립이면 공분산의 (4)에 의해 쌍마다 상관없다.

**4의 증명.** $c = n^{-1}$로 두면 [[order-properties-of-reals]]의 (10)에 의해 $0 < c$이고 $\overline{S} = cS$는 $cS + 0$과 같은 확률변수이다. (2)에 의해 $S$의 분산이 있으므로 분산의 (1)의 (iii)에 의해 $\overline{S}$의 분산이 있다. 분산의 (1)의 (i)에 의해 $X_i$들의 기댓값이 있으므로, 선형성의 (5)의 (ii)에 의해 $\mathbb{E}(S) = \sum_{i=1}^{n} \mathbb{E}(X_i)$이고, 선형성의 (2)(둘째 확률변수를 상수 $0$으로 두고 [[expectation|기댓값]]의 (4)를 쓴다)에 의해 $\mathbb{E}(\overline{S}) = c\,\mathbb{E}(S)$이다. 모든 $i$에서 $\mathbb{E}(X_i) = \mu$이면 합의 선형성의 (2)에 의해 $\mathbb{E}(S) = n\mu$이고 $\mathbb{E}(\overline{S}) = c\,n\mu = \mu$이다.

이제 쌍마다 상관없다고 하자. (i): 분산의 (3)에 의해 $\operatorname{Var}(\overline{S}) = c^2 \operatorname{Var}(S)$이고 $c^2 = 1/n^2$이므로 (3)에서 나온다. (ii): 합의 선형성의 (4)에 의해 $\sum_{i=1}^{n} \operatorname{Var}(X_i) \le nR$이므로 (3)에 의해 $\operatorname{Var}(S) \le nR$이고, $0 < c^2$이므로 순서의 (4)의 (i)과 (iii)에 의해 $\operatorname{Var}(\overline{S}) = c^2 \operatorname{Var}(S) \le c^2 nR = R/n$이다. (iii): 합의 선형성의 (2)에 의해 $\sum_{i=1}^{n} \operatorname{Var}(X_i) = nv$이므로 (3)에 의해 $\operatorname{Var}(S) = nv$이고 $\operatorname{Var}(\overline{S}) = c^2 nv = v/n$이다.
:::

## 예시와 반례

:::example[쌍마다 독립인 세 지시확률변수의 합]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $A_1 = \{1, 2\}$, $A_2 = \{1, 3\}$, $A_3 = \{1, 4\}$라 하고 $X_i = \chi_{A_i}$라 합시다. [[independence-examples|독립의 예와 반례]]의 (1)의 (i), (ii)에 의해 세 사건은 쌍마다 독립이지만 서로 독립은 아닙니다. [[independent-random-variables|독립인 확률변수]]의 (7)에 의해 $X_1, X_2, X_3$은 쌍마다 독립이고, 따라서 (3)을 쓸 수 있습니다. 각 $X_i$는 값이 $0$이나 $1$이어서 $X_i^2 = X_i$이므로, [[expectation|기댓값]]의 (4)에 의해 $\mathbb{E}(X_i^2) = \mathbb{E}(X_i) = P(A_i) = \tfrac{1}{2}$이고 $\operatorname{Var}(X_i) = \tfrac{1}{2} - \tfrac{1}{4} = \tfrac{1}{4}$입니다. (3)에 의해 $\operatorname{Var}(X_1 + X_2 + X_3) = \tfrac{3}{4}$입니다.

직접 확인해 봅시다. $S = X_1 + X_2 + X_3$의 값은 $\omega = 1$에서 $3$, $\omega = 2, 3, 4$에서 $1$입니다. $\mathbb{E}(S) = \tfrac{3 + 1 + 1 + 1}{4} = \tfrac{3}{2}$, $\mathbb{E}(S^2) = \tfrac{9 + 1 + 1 + 1}{4} = 3$이므로 $\operatorname{Var}(S) = 3 - \tfrac{9}{4} = \tfrac{3}{4}$으로 같습니다.
:::

:::counterexample[상관된 두 확률변수의 합의 분산]
$\Omega = \{1, 2\}$ 위의 균등 확률공간에서 $X(1) = 1$, $X(2) = 0$이라 하면 $\mathbb{E}(X) = \tfrac{1}{2}$, $\mathbb{E}(X^2) = \tfrac{1}{2}$이므로 $\operatorname{Var}(X) = \tfrac{1}{4}$입니다.

- $Y = X$이면 $\operatorname{Var}(Y) = \tfrac{1}{4}$이지만 $X + Y = 2X$이므로 [[variance|분산]]의 (3)에 의해 $\operatorname{Var}(X + Y) = 4 \cdot \tfrac{1}{4} = 1$입니다. 분산의 합 $\tfrac{1}{2}$보다 큽니다. 이때 $\operatorname{Cov}(X, Y) = \operatorname{Var}(X) = \tfrac{1}{4}$이고 (1)의 $\tfrac{1}{4} + \tfrac{1}{4} + 2 \cdot \tfrac{1}{4} = 1$과 맞습니다.
- $Y = 1 - X$이면 $\operatorname{Var}(Y) = \tfrac{1}{4}$이지만 $X + Y$는 상수 $1$이므로 $\operatorname{Var}(X + Y) = 0$입니다. 분산의 합 $\tfrac{1}{2}$보다 작습니다. 이때 $\operatorname{Cov}(X, Y) = -\tfrac{1}{4}$입니다.

공분산이 $0$이 아니면 합의 분산은 분산의 합과 다를 수 있습니다.
:::

## 확인 질문

:::check[$X$와 $Y$가 독립이고 $\operatorname{Var}(X) = 2$, $\operatorname{Var}(Y) = 3$이면 $\operatorname{Var}(2X - Y + 5)$는 얼마인가?]
$11$입니다. [[variance|분산]]의 (3)에 의해 $\operatorname{Var}(2X) = 4 \cdot 2 = 8$이고, [[covariance-and-correlation|공분산]]의 (3)의 (ii)와 (4)에 의해 $\operatorname{Cov}(2X, Y) = 2\operatorname{Cov}(X, Y) = 0$입니다. (1)을 $2X$와 $Y$에 쓰면 $\operatorname{Var}(2X - Y) = 8 + 3 - 0 = 11$이고, 상수 $5$를 더해도 분산은 바뀌지 않습니다(분산의 (3)에서 $a = 1$).
:::

:::check[$\operatorname{Var}(X) = \operatorname{Var}(Y) = 1$이고 $\operatorname{Cov}(X, Y) = -1$이면 $X + Y$에 대해 무엇을 말할 수 있는가?]
(1)에 의해 $\operatorname{Var}(X + Y) = 1 + 1 - 2 = 0$이므로, [[variance|분산]]의 (4)의 (i)에 의해 $X + Y$는 확률 $1$로 상수 $\mathbb{E}(X) + \mathbb{E}(Y)$와 같습니다.
:::
