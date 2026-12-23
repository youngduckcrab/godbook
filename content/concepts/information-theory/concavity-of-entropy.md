---
title: 엔트로피의 오목
title_en: Concavity of Entropy
aliases: [엔트로피의 오목성, 섞은 분포의 엔트로피, concavity of entropy, entropy of a mixture]
kind: theorem
field: information-theory
msc: ["94A17", "26B25"]
level: undergrad
summary: 같은 유한집합 위의 두 확률 질량 함수를 섞은 것의 엔트로피는 두 엔트로피를 같은 비율로 평균한 것 이상이다. 섞는 비율이 0 과 1 사이이면 등호는 두 분포가 같을 때만 성립한다. 유한 개의 분포를 섞은 경우도 함께 다룬다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, real-function-space, finite-sum-of-vectors, sum-over-a-finite-set, convex-set, convex-function, jensen-inequality, x-log-x-function, discrete-probability-space, entropy-of-a-finite-distribution, binary-entropy-function]
proof: full
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/entropy_convex.v:211 (entropy_concave)"
    checked: original
    note: "출처는 엔트로피를 log |A| 에서 균등 분포에 대한 상대 엔트로피를 뺀 것으로 쓰고, 상대 엔트로피가 두 분포에 대해 볼록이라는 것에서 오목을 얻는다. 등호 조건은 진술하지 않는다. 이 항목은 함수 nlog 의 순오목을 점마다 써서 등호 조건까지 얻는다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "14절 Quantum entropy 의 Exercise 14.8 의 3, (14.28) (p.142)"
    checked: original
    note: "출처는 밀도 연산자의 엔트로피 S(ρ)에 대해 (2)와 같은 꼴의 부등식을 연습문제로 낸다. 이 항목은 유한집합 위의 확률 질량 함수만 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 볼록집합은 [[convex-set|볼록집합]], 순오목은 [[convex-function|볼록함수]]의 것이다. $A$는 공집합이 아닌 유한집합이고, $\mathbb{R}^A$는 $A$에서 $\mathbb{R}$로의 함수 전체의 [[real-function-space|벡터공간]]이다. $p, q \in \operatorname{PM}(A)$와 실수 $t$에 대하여 $(1 - t)p + tq$는 $a$에서의 값이 $(1 - t)p(a) + tq(a)$인 함수이다.

1. (섞은 분포) $\operatorname{PM}(A)$는 $\mathbb{R}^A$의 볼록집합이다. 곧 $p, q \in \operatorname{PM}(A)$이고 $0 \le t \le 1$이면 $(1 - t)p + tq \in \operatorname{PM}(A)$이다.
2. (순오목) $p$에서의 값이 $\operatorname{H}(p)$인 함수 $\operatorname{PM}(A) \to \mathbb{R}$는 순오목이다. 곧 $p, q \in \operatorname{PM}(A)$이고 $0 \le t \le 1$이면
   $$
   \begin{aligned}
   &(1 - t)\operatorname{H}(p) + t\operatorname{H}(q) \\
   &\quad \le \operatorname{H}\bigl((1 - t)p + tq\bigr)
   \end{aligned}
   $$
   이고, $0 < t < 1$일 때 등호가 성립하는 것은 정확히 $p = q$일 때이다.
3. (유한 개를 섞을 때) $k$가 자연수이고 $p_1, \dots, p_k \in \operatorname{PM}(A)$이며, $t_1, \dots, t_k$가 $0$ 이상인 실수이고 $t_1 + \cdots + t_k = 1$이면 $t_1 p_1 + \cdots + t_k p_k \in \operatorname{PM}(A)$이고
   $$
   \begin{aligned}
   &t_1 \operatorname{H}(p_1) + \cdots + t_k \operatorname{H}(p_k) \\
   &\quad \le \operatorname{H}(t_1 p_1 + \cdots + t_k p_k)
   \end{aligned}
   $$
   이다. $t_1, \dots, t_k$가 모두 양수일 때 등호가 성립하는 것은 정확히 $p_1, \dots, p_k$가 모두 같을 때이다.
:::

:::english
$\operatorname{PM}(A)$ and the entropy $\operatorname{H}(p)$ are as in the entry on the entropy of a finite probability distribution, and convex sets and strict concavity are as in the entries on convex sets and convex functions. $A$ is a nonempty finite set, and $\mathbb{R}^A$ is the vector space of all functions from $A$ to $\mathbb{R}$. For $p, q \in \operatorname{PM}(A)$ and a real number $t$, $(1 - t)p + tq$ is the function whose value at $a$ is $(1 - t)p(a) + tq(a)$.

1. (Mixtures) $\operatorname{PM}(A)$ is a convex subset of $\mathbb{R}^A$; that is, if $p, q \in \operatorname{PM}(A)$ and $0 \le t \le 1$, then $(1 - t)p + tq \in \operatorname{PM}(A)$.
2. (Strict concavity) The function $\operatorname{PM}(A) \to \mathbb{R}$ with value $\operatorname{H}(p)$ at $p$ is strictly concave. That is, if $p, q \in \operatorname{PM}(A)$ and $0 \le t \le 1$, then
   $$
   \begin{aligned}
   &(1 - t)\operatorname{H}(p) + t\operatorname{H}(q) \\
   &\quad \le \operatorname{H}\bigl((1 - t)p + tq\bigr),
   \end{aligned}
   $$
   and for $0 < t < 1$ equality holds exactly when $p = q$.
3. (Finite mixtures) If $k$ is a natural number, $p_1, \dots, p_k \in \operatorname{PM}(A)$, and $t_1, \dots, t_k$ are nonnegative real numbers with $t_1 + \cdots + t_k = 1$, then $t_1 p_1 + \cdots + t_k p_k \in \operatorname{PM}(A)$ and
   $$
   \begin{aligned}
   &t_1 \operatorname{H}(p_1) + \cdots + t_k \operatorname{H}(p_k) \\
   &\quad \le \operatorname{H}(t_1 p_1 + \cdots + t_k p_k).
   \end{aligned}
   $$
   If $t_1, \dots, t_k$ are all positive, equality holds exactly when $p_1, \dots, p_k$ are all equal.
:::

## 직관

동전이 둘 있고 앞면이 나올 확률이 서로 다르다고 합시다. 둘 가운데 하나를 확률 $1 - t$와 $t$로 골라 던지되 어느 것을 골랐는지 알려 주지 않으면, 보는 사람에게 앞면의 확률은 섞은 값 $(1 - t)p + tq$입니다. 이때의 불확실한 정도는, 어느 동전인지 알 때의 불확실한 정도를 평균한 것보다 작지 않습니다. (2)가 이것을 말합니다.

$0 < t < 1$이고 두 분포가 다르면 부등호는 $<$입니다. 적어도 한 점에서 두 확률이 다르고, 그 점에서 $\operatorname{nlog}$의 그래프가 현보다 높기 때문입니다.

## 증명

:::idea
점 $a$마다 $\operatorname{nlog}$의 순오목을 두 수 $p(a)$, $q(a)$에 써서 더한다. 유한 개를 섞는 경우는 옌센 부등식이다.
:::

:::hint
$p \ne q$이면 $p(a) \ne q(a)$인 $a$가 있습니다. 그 $a$의 항 하나에서 부등호가 $<$이면 합은 어떻게 되나요?
:::

:::proof
**(1)의 증명.** $r = (1 - t)p + tq$로 두자. $0 \le 1 - t$, $0 \le t$이므로 $r$의 값은 $0$ 이상이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해 $\sum_{a \in A} r(a) = (1 - t) \cdot 1 + t \cdot 1 = 1$이다.

**(2)의 증명.** $t = 0$이거나 $t = 1$이거나 $p = q$이면 [[convex-function|볼록함수]]의 (1)에 의해 등호가 성립한다. $0 < t < 1$이고 $p \ne q$라 하자. $a \in A$라 하자. $p(a) \ne q(a)$이면 [[x-log-x-function|함수 −x ln x]]의 (3)에 의해
$$
\begin{aligned}
&(1 - t)\operatorname{nlog}(p(a)) + t\operatorname{nlog}(q(a)) \\
&\quad < \operatorname{nlog}\bigl((1 - t)p(a) + tq(a)\bigr)
\end{aligned}
$$
이고, $p(a) = q(a)$이면 양쪽이 같다. $u(a)$를 오른쪽에서 왼쪽을 뺀 수라 하면 $u$의 값은 모두 $0$ 이상이다. $p \ne q$이므로 $p(b) \ne q(b)$인 $b \in A$가 있고 $u(b) > 0$이다. 유한집합 위의 합의 (1)의 (iii)과 (5)의 (iii)에 의해 $0 < u(b) \le \sum_{a \in A} u(a)$이고, 이 합은 (4)의 (i)에 의해 $\operatorname{H}\bigl((1 - t)p + tq\bigr) - (1 - t)\operatorname{H}(p) - t\operatorname{H}(q)$이다.

**(3)의 증명.** (1)과 [[jensen-inequality|옌센 부등식]]의 (1)에 의해 $t_1 p_1 + \cdots + t_k p_k \in \operatorname{PM}(A)$이다. (2)에 의해 $\operatorname{H}$는 순오목이므로 볼록함수의 (1)에 의해 오목이고, 옌센 부등식의 (2)에 의해 부등식이 성립한다. $t_1, \dots, t_k$가 모두 양수일 때의 등호 조건은 순볼록인 $-\operatorname{H}$에 옌센 부등식의 (3)을 쓴 것이다.
:::

## 예시와 반례

:::example[한 점에 몰린 두 분포를 섞기]
$p = (1, 0)$, $q = (0, 1)$이면 $\operatorname{H}(p) = \operatorname{H}(q) = 0$입니다. 섞은 분포는 $(1 - t, t)$이고 그 엔트로피는 [[binary-entropy-function|이진 엔트로피 함수]]의 값 $\operatorname{h}(t)$입니다. $0 < t < 1$이면 양수이고, $t = 1/2$이면 $\ln 2$입니다.
:::

:::example[두 확률을 가깝게 고치기]
$p = (3/4, 1/4)$과 자리를 바꾼 $q = (1/4, 3/4)$을 반씩 섞으면 $(1/2, 1/2)$입니다. $\operatorname{H}(p) = \operatorname{H}(q) = \operatorname{h}(1/4) \approx 0.5623$이고 섞은 것의 엔트로피는 $\ln 2 \approx 0.6931$입니다. 비율을 바꾸어 $t = 1/4$로 섞으면 $(5/8, 3/8)$이고 $\operatorname{h}(3/8) \approx 0.6616$으로, 역시 $0.5623$보다 큽니다.
:::

:::counterexample[분포를 섞는 대신 값을 평균한 경우]
(2)는 확률을 평균하는 것에 관한 말이지, 확률변수의 값을 평균하는 것에 관한 말이 아닙니다. 공평한 동전에서 $X$를 앞면이면 $1$, 뒷면이면 $0$으로 하고 $Y = 1 - X$로 둡시다. $\operatorname{H}(X) = \operatorname{H}(Y) = \ln 2$이지만, 두 값의 평균 $\frac{1}{2}(X + Y)$는 늘 $1/2$이어서 엔트로피가 $0$입니다.
:::

## 확인 질문

:::check[(3)으로 $\{1, \dots, n\}$ 위의 분포 $p$에서 $\operatorname{H}(p) \le \ln n$을 얻을 수 있는가?]
얻을 수 있습니다. $p$의 값을 $1$자리씩 돌려 가며 옮긴 분포를 $p_1, \dots, p_n$이라 합시다. 엔트로피는 전단사로 옮겨도 같으므로 모두 $\operatorname{H}(p)$입니다. 이들을 $1/n$씩 섞으면 자리마다 $p$의 값이 한 번씩 더해져 $1/n$이 됩니다. (3)에 의해 $\operatorname{H}(p) \le \operatorname{H}(1/n, \dots, 1/n) = \ln n$입니다. 등호는 $p_1, \dots, p_n$이 모두 같을 때, 곧 $p$가 균등 분포일 때입니다.
:::

:::check[$t = 0$일 때에도 (2)의 등호가 $p = q$를 뜻하는가?]
아닙니다. $t = 0$이면 섞은 분포가 $p$이므로 $q$가 무엇이든 등호입니다. 그래서 등호 조건에는 $0 < t < 1$이 붙어 있습니다. (3)에서 $t_1, \dots, t_k$가 모두 양수라고 한 것도 같은 까닭입니다.
:::
