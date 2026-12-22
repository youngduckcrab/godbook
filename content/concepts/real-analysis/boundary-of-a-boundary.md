---
title: 경계의 경계
title_en: The Boundary of a Boundary
aliases: [∂∂ = 0, 입방체의 경계의 경계, boundary of a boundary vanishes]
kind: theorem
field: real-analysis
msc: ["58A10", "57N65"]
level: undergrad
summary: "입방체 사슬의 경계를 다시 경계로 바꾸면 모든 입방체의 계수의 합이 0 이 된다는 것을 증명한다. 좌표 두 개를 묶는 두 순서가 같은 입방체를 주고 부호가 반대이기 때문이다. 따라서 그 위의 모든 적분은 0 이다."
requires: [set, subset, function, function-composition, injective-surjective-bijective, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, euclidean-metric-on-rn, open-set-in-metric-space, closed-box-in-rn, differential-form, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, boundary-of-a-cube]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "7.2절 Paired Codimension-2 Face Cancellation (p.14); 10.1–10.2절 (p.16–17)"
    checked: original
    note: "면의 면을 번호의 쌍으로 적고, i ≤ j 이면 (j + 1, i), i > j 이면 (j, i − 1) 로 보내는 뒤집기로 모든 항이 짝을 이루어 지워진다고 증명한다. 이 항목의 (2)의 증명은 같은 짝짓기를 1부터 세는 번호로 쓴 것이다. 7.2절과 10.1절은 상자의 같은 면에 이르는 두 길의 부호가 반대라는 것을 먼저 보인다. 10.2절은 ∂(∂σ) 위의 적분이 0 이라는 것도 적으며, (3)과 같은 내용이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Boundaries 절, tex/diffgeo/stokes.tex:343–387, 428–431; 연습문제, tex/diffgeo/stokes.tex:860–866"
    checked: original
    note: "정사각형 하나에서 ∂(∂c) 의 꼭짓점이 지워지는 예가 있고, 일반의 명제를 증명 없이 적고(429–431행) 증명을 연습문제로 둔다(860–866행). (4)는 그 예와 같은 계산이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k \ge 2$인 정수 $k$와 자연수 $n$을 잡고, $\mathbb{R}^n$에 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $k$-입방체는 [[cube-in-rn|k-입방체]], 사슬, 계수의 합, "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 끝 면 $c_i^+$, 시작 면 $c_i^-$, 경계 $\partial$은 [[boundary-of-a-cube|입방체의 경계]]의 것이다. $c$는 $\mathbb{R}^n$의 $k$-입방체이고 $A$는 $\mathbb{R}^n$의 $k$-입방체 사슬이다. $\partial c$는 $(k - 1)$-입방체 사슬이고 $k - 1 \ge 1$이므로 $\partial(\partial c)$가 정해진다.

1. (면의 면) $i$, $l$이 $1 \le i < l \le k$인 정수이고 $\alpha$, $\beta$가 저마다 $+$나 $-$이면
   $$
   \bigl(c_l^\alpha\bigr)_i^\beta = \bigl(c_i^\beta\bigr)_{l-1}^\alpha
   $$
   이다.
2. (계수의 합) 사슬 $\partial(\partial c)$에는 항이 $4k(k - 1)$개 있고, 모든 $(k - 2)$-입방체에서 그 계수의 합은 $0$이다. $\partial(\partial A)$에서도 모든 $(k - 2)$-입방체의 계수의 합이 $0$이다.
3. (적분) $\omega$가 $\partial(\partial A)$의 상을 포함하는 $\mathbb{R}^n$의 열린집합 위의 연속인 $(k - 2)$-형식이면
   $$
   \int_{\partial(\partial A)} \omega = 0
   $$
   이다. 곧 $\partial(\partial A)$와 빈 사슬의 적분이 같다.
4. ($k = 2$) $k = 2$이고 $c$의 정의역을 정하는 두 점이 $a$, $b$이면 $\partial(\partial c)$의 여덟 항은 네 점 $c((b_1, b_2))$, $c((b_1, a_2))$, $c((a_1, b_2))$, $c((a_1, a_2))$가 저마다 계수 $1$과 $-1$로 한 번씩 나온 것이다.
:::

:::english
Let $k \ge 2$ be an integer, $c$ a $k$-cube in $\mathbb{R}^n$ and $A$ a chain of $k$-cubes in $\mathbb{R}^n$. Since $k - 1 \ge 1$, the chain $\partial(\partial c)$ is defined.

1. (Faces of faces) If $1 \le i < l \le k$ and each of $\alpha$, $\beta$ is $+$ or $-$, then $(c_l^\alpha)_i^\beta = (c_i^\beta)_{l-1}^\alpha$.
2. (Sums of coefficients) The chain $\partial(\partial c)$ has $4k(k-1)$ terms, and for every $(k-2)$-cube the sum of its coefficients is $0$. The same holds for the sums of coefficients in $\partial(\partial A)$.
3. (Integrals) If $\omega$ is a continuous $(k-2)$-form on an open set containing the image of $\partial(\partial A)$, then $\int_{\partial(\partial A)} \omega = 0$. That is, $\partial(\partial A)$ and the empty chain have the same integrals.
4. ($k = 2$) If $k = 2$ and the domain of $c$ is determined by $a$ and $b$, then the eight terms of $\partial(\partial c)$ are the four points $c((b_1, b_2))$, $c((b_1, a_2))$, $c((a_1, b_2))$, $c((a_1, a_2))$, each once with coefficient $1$ and once with coefficient $-1$.
:::

## 직관

정사각형의 둘레를 한 바퀴 돌면 출발한 곳으로 돌아옵니다. 변마다 끝점에 $+$, 시작점에 $-$를 붙여 모두 더하면, 꼭짓점마다 한 변이 들어오고 한 변이 나가므로 모두 지워집니다. 정육면체에서는 모서리가 이 역할을 합니다. 모서리 하나는 정확히 두 면이 만나는 곳이고, 두 면이 그 모서리를 서로 반대 방향으로 지나갑니다.

일반의 $k$에서 면의 면은 좌표 두 개를 끝 값에 묶은 것입니다. 어느 좌표를 먼저 묶든 결과는 같습니다. 그런데 앞 번호의 좌표를 먼저 묶으면 뒤 번호가 하나 당겨지므로 부호 $(-1)^{l-1}$의 지수가 하나 줄고, 두 순서의 부호가 반대가 됩니다. 경계의 정의에 $(-1)^{i-1}$이 있는 덕분입니다.

$\partial(\partial c)$가 항이 없는 빈 사슬이라는 뜻은 아닙니다. 항은 $4k(k-1)$개가 그대로 있고, 둘씩 지워져 계수의 합과 적분이 $0$이 됩니다.

## 증명

:::idea
$\partial(\partial c)$의 항을 묶은 좌표의 번호와 끝의 부호로 이름 짓고, 두 좌표를 묶는 순서를 바꾸는 짝짓기를 만든다. 짝은 같은 입방체이고 계수의 부호가 반대이다.
:::

:::hint
- 길이 $k - 2$인 벡터에 먼저 $i$번째 자리, 다음에 $l$번째 자리를 끼워 넣는 것과 순서를 바꾼 것을 견주어 보자. $i < l$이면 두 번째 방법에서 처음 끼워 넣을 자리는 몇 번째인가?
- 계수에 붙는 부호를 $(-1)^{i+l}$ 꼴로 적어 보자.
:::

:::proof
**1의 증명.** $c$의 정의역 $T$를 정하는 두 점을 $a$, $b$라 하고, $\alpha$가 $+$이면 $\sigma = b_l$, $-$이면 $\sigma = a_l$, $\beta$가 $+$이면 $\rho = b_i$, $-$이면 $\rho = a_i$라 하자.

$k = 2$이면 $i = 1$, $l = 2$이다. $c_2^\alpha$의 $te_1$에서의 값은 $c((t, \sigma))$이므로 $(c_2^\alpha)_1^\beta$는 점 $c((\rho, \sigma))$이고, $c_1^\beta$의 $te_1$에서의 값은 $c((\rho, t))$이므로 $(c_1^\beta)_1^\alpha$도 점 $c((\rho, \sigma))$이다.

$k \ge 3$이라 하자. $c_l^\alpha$의 정의역은 $T$에서 $l$번째 변을 뺀 상자이고, $i < l$이므로 그 $i$번째 변은 $T$의 $i$번째 변이다. $c_i^\beta$의 정의역은 $T$에서 $i$번째 변을 뺀 상자이고, $l > i$이므로 그 $(l - 1)$번째 변은 $T$의 $l$번째 변이다. 따라서 두 면의 면의 정의역은 모두 $T$에서 $i$번째와 $l$번째 변을 뺀 $\mathbb{R}^{k-2}$의 상자이고, $u$에서의 값은 각각 $c(j_{l,\sigma}(j_{i,\rho}(u)))$와 $c(j_{i,\rho}(j_{l-1,\sigma}(u)))$이다. $u$에서 두 점
$$
\begin{gathered}
j_{l,\sigma}(j_{i,\rho}(u)), \\
j_{i,\rho}(j_{l-1,\sigma}(u))
\end{gathered}
$$
은 모두 $i$번째 값이 $\rho$, $l$번째 값이 $\sigma$이고 나머지 자리에 $u_1, \dots, u_{k-2}$가 순서대로 놓인 점이다. 첫째에서는 $\rho$를 $i$번째에 넣은 뒤 $l > i$번째에 $\sigma$를 넣어도 $\rho$의 자리가 바뀌지 않고, 둘째에서는 $\sigma$를 $(l - 1)$번째에 넣은 뒤 $i \le l - 1$번째에 $\rho$를 넣으므로 $\sigma$가 $l$번째로 밀린다. 그러므로 두 값은 같다.

**2의 증명.** $+$를 $1$, $-$를 $-1$로 보자. $\partial c$의 항은 $l \in \{1, \dots, k\}$와 $\alpha \in \{1, -1\}$마다 계수 $(-1)^{l-1}\alpha$가 붙은 $c_l^\alpha$이고, $c_l^\alpha$는 $(k - 1)$-입방체이므로 $\partial(\partial c)$의 항은
$$
\begin{aligned}
&\Lambda = \{(l, \alpha, i, \beta) : \\
&\qquad 1 \le l \le k,\ 1 \le i \le k - 1, \\
&\qquad \alpha, \beta \in \{1, -1\}\}
\end{aligned}
$$
의 원소마다 하나씩, 계수
$$
\begin{aligned}
\mu(l, \alpha, i, \beta) &= (-1)^{l-1}(-1)^{i-1}\alpha\beta \\
&= (-1)^{l+i}\alpha\beta
\end{aligned}
$$
가 붙은 $(c_l^\alpha)_i^\beta$이다. 항의 개수는 $2k \cdot 2(k - 1) = 4k(k - 1)$이다.

$\Lambda$에서 $\Lambda$로의 함수 $\theta$를
$$
\begin{aligned}
&\theta(l, \alpha, i, \beta) \\
&\ = \begin{cases}
(i, \beta, l - 1, \alpha) & (i < l) \\
(i + 1, \beta, l, \alpha) & (l \le i)
\end{cases}
\end{aligned}
$$
로 정하자. $i < l$이면 $1 \le i \le k$이고 $1 \le l - 1 \le k - 1$이며, $l \le i$이면 $i + 1 \le k$이고 $l \le k - 1$이므로 값은 $\Lambda$의 원소이다. $i < l$이면 $\theta$의 값은 첫째 번호 $i$가 셋째 번호 $l - 1$ 이하이므로 다시 $\theta$를 쓰면 둘째 식에 의해 $(l, \alpha, i, \beta)$로 돌아온다. $l \le i$이면 셋째 번호 $l$이 첫째 번호 $i + 1$보다 작으므로 첫째 식에 의해 돌아온다. 따라서 $\theta$는 전단사이다.

짝은 같은 입방체이다. $i < l$이면 이것은 (1)이다. $l \le i$이면 $l < i + 1$이므로 (1)에서 작은 번호를 $l$, 큰 번호를 $i + 1$로 두면 $(c_{i+1}^\beta)_l^\alpha = (c_l^\alpha)_i^\beta$이다. 짝의 계수는 부호가 반대이다. 번호의 합이 $i + (l - 1)$이거나 $(i + 1) + l$로 $l + i$와 $1$만큼 다르기 때문이다.

$e$를 $(k - 2)$-입방체라 하고 $(c_l^\alpha)_i^\beta = e$인 $(l, \alpha, i, \beta)$ 전체의 집합을 $\Lambda_e$라 하자. $\theta$는 $\Lambda_e$에서 자신으로의 전단사이고 $\mu \circ \theta = -\mu$이므로, [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해
$$
\begin{aligned}
\sum_{\lambda \in \Lambda_e} \mu(\lambda) &= \sum_{\lambda \in \Lambda_e} \mu(\theta(\lambda)) \\
&= -\sum_{\lambda \in \Lambda_e} \mu(\lambda)
\end{aligned}
$$
이다. 따라서 $e$의 계수의 합은 $0$이다. $A = m_1c_1 + \cdots + m_rc_r$이면 [[boundary-of-a-cube|입방체의 경계]]의 (4)에 의해 $\partial(\partial A) = m_1\partial(\partial c_1) + \cdots + m_r\partial(\partial c_r)$이고, $e$의 계수의 합은 항마다의 계수의 합에 $m_i$를 곱해 더한 것이므로 $0$이다.

**3의 증명.** (2)와 [[chain-of-cubes|입방체 사슬]]의 (4)의 (i)이다. $k = 2$이면 $0$-입방체 사슬인데 그 (i)은 $k = 0$에서도 성립한다.

**4의 증명.** $\partial c = c_1^+ - c_1^- - c_2^+ + c_2^-$의 네 항에서 끝점과 시작점을 읽으면
$$
\begin{aligned}
\partial c_1^+ &= c((b_1, b_2)) - c((b_1, a_2)), \\
-\partial c_1^- &= -c((a_1, b_2)) + c((a_1, a_2)), \\
-\partial c_2^+ &= -c((b_1, b_2)) + c((a_1, b_2)), \\
\partial c_2^- &= c((b_1, a_2)) - c((a_1, a_2))
\end{aligned}
$$
이고, 네 점이 저마다 $1$과 $-1$로 한 번씩 나온다.
:::

## 예시와 반례

:::example[정육면체의 모서리 하나]
$T = \{t \in \mathbb{R}^3 : 0 \le t_1, t_2, t_3 \le 1\}$, $c = i_T$이고 모서리 $e(se_1) = (1, 1, s)$를 봅시다. $e$는 면 $c_1^+(s) = (1, s_1, s_2)$의 첫째 끝 면이고 면 $c_2^+(s) = (s_1, 1, s_2)$의 첫째 끝 면입니다. $\partial(\partial c)$에서 계수는 각각 $(-1)^{1+1} = 1$과 $(-1)^{2+1} = -1$입니다. 짝짓기로는 $\theta(2, 1, 1, 1) = (1, 1, 1, 1)$입니다. $k = 3$이면 항이 $24$개이고 모서리 $12$개가 두 번씩 나옵니다.
:::

:::counterexample[부호를 모두 + 로 두면 지워지지 않는다]
경계를 부호 $(-1)^{i-1}$ 없이 $c_1^+ - c_1^- + c_2^+ - c_2^-$로 정했다고 해 봅시다. 정사각형의 $i_T$에서 다시 경계를 잡으면 꼭짓점 $(b_1, b_2)$는 $c_1^+$의 끝점으로 한 번, $c_2^+$의 끝점으로 한 번 나오고 계수는 둘 다 $1$입니다. 계수의 합은 $2$가 되어 (2)가 깨집니다.
:::

## 확인 질문

:::check[경계의 적분이 늘 0 인 사슬은 다른 사슬의 경계인가?]
그런 결론은 이 정리에 들어 있지 않습니다. 이 정리는 사슬 $\partial A$의 경계 위의 적분이 $0$이라고만 말합니다. 원점을 뺀 평면 안에서 단위원을 한 바퀴 도는 $1$-입방체는 시작점과 끝점이 같아 경계의 적분이 $0$입니다. 이것이 원점을 뺀 평면 안의 $2$-입방체 사슬의 경계와 적분이 같을 수 있는지는 따로 따져야 하는 물음입니다.
:::

:::check[k = 1 이면 왜 이 정리를 말하지 않는가?]
$k = 1$이면 $\partial c$는 $0$-입방체 사슬이고, $0$-입방체 사슬에는 경계를 정하지 않았습니다. $\partial(\partial c)$라는 말이 뜻을 갖지 않습니다.
:::
