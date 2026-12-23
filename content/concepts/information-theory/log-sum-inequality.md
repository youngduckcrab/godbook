---
title: 로그합 부등식
title_en: The Log-Sum Inequality
aliases: [로그 합 부등식, log-sum inequality, log sum inequality]
kind: theorem
field: information-theory
msc: ["26D15", "94A17"]
level: undergrad
summary: 유한집합 위의 0 이상인 두 함수 u, v 에서 u ln(u/v)를 점마다 구해 더한 값은, u 와 v 를 먼저 더한 뒤 한 번에 구한 값보다 작지 않다. 등호는 u 가 v 의 상수배일 때만 성립한다. 깁스 부등식을 합이 1 이 아닌 함수로 넓힌 꼴이다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, entropy-of-a-finite-distribution, relative-entropy]
proof: full
sources:
  - ref: infotheo-rocq-formalization
    loc: "probability/log_sum.v:22 (log_sum_stmt), 29 (log_sum1), 125 (log_sum)"
    checked: original
    note: "출처의 진술은 0 이상인 두 함수 f, g 와 f 가 g 로 지배된다는 가정에서 유한집합 C 위의 부등식 하나이고, 등호 조건은 진술에 없다. 출처는 g 의 합이 f 의 합과 같게 상수를 곱해 맞춘 뒤 점마다의 어림을 더한다. 이 항목은 두 함수를 각각 합으로 나누어 분포로 만들고 깁스 부등식을 쓰며, 등호 조건도 거기서 얻는다. 출처의 log 는 밑이 2 이다."
  - ref: mathlib4-information-theory
    loc: "KullbackLeibler/Basic.lean:340 (mul_log_le_toReal_klDiv)"
    checked: original
    note: "두 유한 측도에서 전체 크기로 쓴 식이 발산 이하라는 보조정리이다. 발산의 정의에 들어 있는 전체 크기의 차를 양변에서 지우면 (2)의 부등식과 같은 꼴이 된다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
"지배된다"와 상대 엔트로피 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이며, $\ln$은 [[natural-logarithm|자연로그]]이다.

$A$는 유한집합이고 $u, v : A \to \mathbb{R}$는 값이 모두 $0$ 이상인 함수이며 $u$가 $v$로 지배된다고 하자. 곧 $v(a) = 0$이면 $u(a) = 0$이다. $A_0 = \{a \in A : 0 < u(a)\}$, $\alpha = \sum_{a \in A} u(a)$, $\beta = \sum_{a \in A} v(a)$로 두고
$$
L = \sum_{a \in A_0} u(a) \ln \frac{u(a)}{v(a)}
$$
라 하자. $a \in A_0$이면 $v(a) > 0$이므로 $L$은 정해진다.

1. (합이 $0$인 경우) $\alpha = 0$이면 $A_0 = \emptyset$이고 $L = 0$이다. $\alpha > 0$이면 $\beta > 0$이다.
2. (로그합 부등식) $\alpha > 0$이면
   $$
   \alpha \ln \frac{\alpha}{\beta} \le L
   $$
   이다. 등호가 성립하는 것은 정확히 $u(a) = c\,v(a)$가 모든 $a \in A$에서 성립하는 실수 $c$가 있을 때이고, 이때 $c = \alpha/\beta$이다.
3. (상대 엔트로피와의 관계) $\alpha > 0$이면 $p(a) = u(a)/\alpha$, $q(a) = v(a)/\beta$로 정한 두 함수는 $\operatorname{PM}(A)$의 원소이고, $p$는 $q$로 지배되며
   $$
   L = \alpha \operatorname{D}(p \,\|\, q) + \alpha \ln \frac{\alpha}{\beta}
   $$
   이다.
:::

:::english
"Dominated" and the relative entropy $\operatorname{D}(p \,\|\, q)$ are as in the entry on relative entropy, sums are sums over a finite set, and $\ln$ is the natural logarithm.

Let $A$ be a finite set and $u, v : A \to \mathbb{R}$ functions with all values at least $0$ such that $u$ is dominated by $v$; that is, $u(a) = 0$ whenever $v(a) = 0$. Put $A_0 = \{a \in A : 0 < u(a)\}$, $\alpha = \sum_{a \in A} u(a)$, $\beta = \sum_{a \in A} v(a)$, and $L = \sum_{a \in A_0} u(a) \ln \frac{u(a)}{v(a)}$. If $a \in A_0$ then $v(a) > 0$, so $L$ is defined.

1. (Sum equal to $0$) If $\alpha = 0$, then $A_0 = \emptyset$ and $L = 0$. If $\alpha > 0$, then $\beta > 0$.
2. (Log-sum inequality) If $\alpha > 0$, then $\alpha \ln \frac{\alpha}{\beta} \le L$. Equality holds exactly when there is a real number $c$ with $u(a) = c\,v(a)$ for all $a \in A$, and then $c = \alpha/\beta$.
3. (Relation to relative entropy) If $\alpha > 0$, then the functions given by $p(a) = u(a)/\alpha$ and $q(a) = v(a)/\beta$ are elements of $\operatorname{PM}(A)$, $p$ is dominated by $q$, and $L = \alpha \operatorname{D}(p \,\|\, q) + \alpha \ln \frac{\alpha}{\beta}$.
:::

## 직관

$u(a)$와 $v(a)$의 비 $u(a)/v(a)$를 점마다 보면서 로그를 구해 더한 것이 $L$입니다. 점들을 한 덩어리로 합치면 비는 $\alpha/\beta$ 하나만 남고, 그때의 값이 $\alpha\ln(\alpha/\beta)$입니다. 합치면 점마다 비가 달랐다는 사실을 잊으므로 값이 줄어들거나 그대로입니다. 비가 처음부터 모두 같았다면 잊은 것이 없어 등호가 됩니다.

$u$와 $v$의 합이 모두 $1$이면 $\alpha\ln(\alpha/\beta) = 0$이고 $L$은 상대 엔트로피입니다. 그러므로 이 부등식은 [[relative-entropy|깁스 부등식]]을 합이 $1$이 아닌 함수로 넓힌 것입니다. 증명은 거꾸로, 합으로 나누어 깁스 부등식으로 되돌아갑니다.

## 증명

:::idea
$u$와 $v$를 각각 합 $\alpha$, $\beta$로 나누면 두 분포가 된다. 나눌 때 생기는 $\ln(\alpha/\beta)$를 떼어 내면 남는 것은 상대 엔트로피의 $\alpha$배이다.
:::

:::hint
$\dfrac{u(a)}{v(a)} = \dfrac{p(a)}{q(a)} \cdot \dfrac{\alpha}{\beta}$에 로그를 취한다.
:::

:::proof
**(1)의 증명.** $u$의 값은 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)에 의해 모든 $a \in A$에서 $u(a) \le \alpha$이다. $\alpha = 0$이면 모든 $u(a)$가 $0$이므로 $A_0 = \emptyset$이고 $L$은 빈 합이다. $\alpha > 0$이면 모든 $u(a)$가 $0$일 수는 없으므로 $a \in A_0$이 있고, $0 < v(a) \le \beta$이다.

**(3)의 증명.** $\alpha > 0$이면 (1)에 의해 $\beta > 0$이다. $p$, $q$의 값은 $0$ 이상이고 합은 $\alpha/\alpha = 1$, $\beta/\beta = 1$이다. $q(a) = 0$이면 $v(a) = 0$이므로 $u(a) = 0$이고 $p(a) = 0$이다. $\operatorname{supp} p = A_0$이고, $a \in A_0$이면 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\begin{aligned}
&u(a) \ln \frac{u(a)}{v(a)} \\
&\quad = \alpha\,p(a) \ln \frac{p(a)}{q(a)} + u(a) \ln \frac{\alpha}{\beta}
\end{aligned}
$$
이다. $A_0$ 위에서 더하면 $\sum_{a \in A_0} u(a) = \alpha$이므로 (3)의 등식이 나온다.

**(2)의 증명.** [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 $\operatorname{D}(p \,\|\, q) \ge 0$이고, $\alpha > 0$이므로 (3)에서 부등식이 나온다. 등호가 성립하는 것은 정확히 $\operatorname{D}(p \,\|\, q) = 0$일 때, 곧 $p = q$일 때이고, 이것은 모든 $a$에서 $u(a) = (\alpha/\beta)\,v(a)$라는 말이다. 거꾸로 실수 $c$가 있어 모든 $a$에서 $u(a) = c\,v(a)$이면, 더하여 $\alpha = c\beta$이므로 $c = \alpha/\beta$이다.
:::

## 예시와 반례

:::example[점이 둘일 때]
$u = (1, 3)$, $v = (2, 2)$라 합시다. $\alpha = \beta = 4$이므로 왼쪽은 $4\ln 1 = 0$이고,
$$
\begin{aligned}
L &= \ln\tfrac{1}{2} + 3\ln\tfrac{3}{2} \\
&= 3\ln 3 - 4\ln 2 \approx 0.5232
\end{aligned}
$$
입니다. 두 점의 비는 $1/2$과 $3/2$으로 다르고, 부등식은 순부등식입니다.
:::

:::example[비가 모두 같은 경우]
$u = (2, 4, 0)$, $v = (1, 2, 0)$이면 $u = 2v$이고 $\alpha = 6$, $\beta = 3$입니다. $L = 2\ln 2 + 4\ln 2 = 6\ln 2$이고 $\alpha\ln(\alpha/\beta) = 6\ln 2$이므로 등호가 성립합니다. 셋째 점에서는 $u$와 $v$가 모두 $0$이고, 이 점은 합에 들어가지 않습니다.
:::

:::counterexample[양수인 점들에서만 비가 같은 경우]
$u = (1, 0)$, $v = (1, 1)$이라 합시다. $A_0$의 원소는 첫 점 하나이고 거기서 비는 $1$입니다. 그러나 $L = 0$이고 $\alpha\ln(\alpha/\beta) = \ln(1/2) < 0$이어서 등호가 성립하지 않습니다. 등호 조건은 $A_0$에서만이 아니라 $A$의 모든 점에서 $u(a) = c\,v(a)$라는 것입니다.
:::

## 확인 질문

:::check[$L$은 늘 $0$ 이상인가?]
그렇지 않습니다. 점이 하나이고 $u = 1$, $v = 2$이면 $L = \ln(1/2) < 0$입니다. (2)에 의해 $\alpha \ge \beta > 0$이면 $L \ge \alpha\ln(\alpha/\beta) \ge 0$입니다.
:::

:::check[$u$와 $v$에 같은 양수 $c$를 곱하면 부등식의 두 변은 어떻게 되는가?]
둘 다 $c$배가 됩니다. 비 $u(a)/v(a)$와 $\alpha/\beta$는 그대로이고, 로그 앞에 곱해진 $u(a)$와 $\alpha$만 $c$배가 되기 때문입니다.
:::
