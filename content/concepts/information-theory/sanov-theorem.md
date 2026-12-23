---
title: 사노프 정리
title_en: Sanov's Theorem
aliases: [사노프의 정리, 큰 편차 정리, Sanov theorem, large deviations for types]
kind: theorem
field: information-theory
msc: ["60F10", "94A15"]
level: undergrad
summary: 글자를 분포 q 에서 독립으로 n번 뽑은 열의 유형이 확률 질량 함수들의 집합 E 에 들 확률을 어림한다. 위의 한계는 E 에 든 유형의 상대 엔트로피의 하한으로, 아래의 한계는 E 에 든 유형 하나로 적힌다. q 의 값이 모두 양수이고 E 가 그 내부의 폐포에 들면, 확률의 로그를 n 으로 나눈 값은 q 에 대한 상대 엔트로피의 E 위의 하한에 음의 부호를 붙인 수로 수렴한다.
requires: [set, function, finite-set, number-of-elements-is-unique, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, archimedean-property, floor-function, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, x-log-x-function, continuous-function, continuity-of-sum-and-product, limit-of-sequence, limit-is-unique, metric-space, open-ball, topology-examples, interior-and-closure, closure-in-a-metric-space, continuity-in-metric-spaces, discrete-probability-space, properties-of-probability, entropy-of-a-finite-distribution, relative-entropy, self-information-and-aep, type-of-a-string, number-of-types, probability-of-a-type-class]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "2절 (2.7) (p.18), 5절 Theorem 5.1 (5.1)–(5.4), (5.5)–(5.7), Corollary 5.3 (5.8) (p.42), Exercise 5.4 앞의 문단과 (5.13) 뒤의 문장 (p.43), (5.15), 증명 (5.20)–(5.23) (p.44), (5.25), (5.27), (5.28) (p.45)"
    checked: original
    note: "출처는 상대 엔트로피가 ∞ 일 수 있게 하고, 확률의 로그를 N 으로 나눈 것의 liminf 와 limsup 을 B 의 내부와 폐포 위의 하한으로 누른다(5.1). 두 하한이 같으면 극한이 있다는 것이 Corollary 5.3 이다. 이 항목은 ∞ 와 liminf, limsup 을 쓰지 않으려고, 자연수 n 하나에서의 두 어림을 (1), (2)로, q 의 값이 모두 양수일 때의 극한을 (4)로 나누어 적는다. (4)의 가정은 출처의 (5.6)이고, 출처도 q 의 값이 모두 양수이면 둘째 포함이 저절로 성립한다고 적는다. 증명의 길은 출처와 같다. 출처는 p 로 가는 유형의 열을 'we can find' 라고만 적고, 이 항목은 (3)의 (ii)에서 바닥 함수로 유형을 만든다. 출처의 거리(5.7)는 차의 절댓값의 합이고 이 항목의 거리는 그 최댓값이다. 2절의 (2.7)은 B 가 열린집합인 경우를 극한으로 적은 것이다. '유형이 하나도 들지 않는 집합' 과 같은 현상을 출처도 B = {p} 로 든다(p.43). (1)과 (2)는 (5.21)과 (5.28)의 어림에 해당한다. 예시 '분포 자신이 드는 집합'과 같은 상황을 출처는 (5.13) 뒤의 문장(p.43)과 (5.15)(p.44)에서 들고 확률이 1 로 간다고 적는다. 이 예시는 q 가 E 의 경계에 있어 홀수인 길이마다 확률이 1/2 인 경우이다. 상대 엔트로피가 첫째 변수에 대해 연속이라는 (3)의 (iii)의 사실은 p.42 에서 출처가 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$-유형, $\operatorname{PM}_n(A)$, 기호열 $x$의 유형 $t_x$, 확률 $P_q^n$은 [[type-of-a-string|기호열의 유형과 유형류]]의 것이고, $\operatorname{PM}(A)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이며, "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. 하한 $\inf$는 [[upper-bound-and-supremum|상계와 상한]]의 것이고, $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. $A$는 공집합이 아닌 유한집합이고 $q \in \operatorname{PM}(A)$이다. $E \subseteq \operatorname{PM}(A)$이고 $n$이 자연수일 때
$$
P_q^n(t_x \in E) = P_q^n(\{x \in A^n : t_x \in E\})
$$
로 줄여 쓴다.

**$\operatorname{PM}(A)$의 거리.** $p, p' \in \operatorname{PM}(A)$에 대하여
$$
\begin{aligned}
&d(p, p') \\
&= \max\{|p(a) - p'(a)| : a \in A\}
\end{aligned}
$$
로 정한다. 아래 (3)의 (i)에 의해 $(\operatorname{PM}(A), d)$는 [[metric-space|거리공간]]이다. $\operatorname{PM}(A)$에는 이 거리의 [[topology-examples|거리위상]]을 주고, $E \subseteq \operatorname{PM}(A)$의 내부 $\operatorname{Int} E$와 폐포 $\overline{E}$는 이 공간 $\operatorname{PM}(A)$에서의 [[interior-and-closure|내부와 폐포]]이다.

다음이 성립한다.

1. (위의 한계) $m$이 실수이고, $E$에 들고 $q$로 지배되는 모든 $n$-유형 $t$에서 $\operatorname{D}(t \,\|\, q) \ge m$이면
   $$
   \begin{aligned}
   &P_q^n(t_x \in E) \\
   &\quad \le (n + 1)^{|A|} \exp(-nm)
   \end{aligned}
   $$
   이다. $E$에 들고 $q$로 지배되는 $n$-유형이 없으면 $P_q^n(t_x \in E) = 0$이다.
2. (아래의 한계) $t$가 $E$에 들고 $q$로 지배되는 $n$-유형이면
   $$
   P_q^n(t_x \in E) \ge \frac{\exp(-n\operatorname{D}(t \,\|\, q))}{(n + 1)^{|A|}}
   $$
   이다.
3. (거리와 유형)
   - (i) $d$는 $\operatorname{PM}(A)$ 위의 거리이다.
   - (ii) 모든 $p \in \operatorname{PM}(A)$와 자연수 $n$에 대하여 $d(p, t) < |A|/n$인 $n$-유형 $t$가 있다.
   - (iii) 모든 $a \in A$에서 $q(a) > 0$이면 모든 $p \in \operatorname{PM}(A)$가 $q$로 지배되고, $p$에서의 값이 $\operatorname{D}(p \,\|\, q)$인 함수 $\operatorname{PM}(A) \to \mathbb{R}$는 $\mathbb{R}$에 보통 거리를 줄 때 연속이다.
4. (**사노프 정리**, Sanov's theorem) 모든 $a \in A$에서 $q(a) > 0$이고, $\operatorname{Int} E \ne \emptyset$이며 $E \subseteq \overline{\operatorname{Int} E}$라 하자.
   $$
   J = \inf\{\operatorname{D}(p \,\|\, q) : p \in E\}
   $$
   로 두면 $J$는 $0$ 이상인 실수이다. 모든 양의 실수 $\delta$에 대하여 자연수 $N$이 있어, $n \ge N$인 모든 자연수 $n$에서 $P_q^n(t_x \in E) > 0$이고
   $$
   \Bigl| \frac{1}{n} \ln P_q^n(t_x \in E) + J \Bigr| < \delta
   $$
   이다. 곧 $\frac{1}{n} \ln P_q^n(t_x \in E)$는 충분히 큰 모든 $n$에서 정해지고 $-J$로 수렴한다.
:::

:::english
$n$-types, $\operatorname{PM}_n(A)$, the type $t_x$ of a string $x$ and the probability $P_q^n$ are as in the entry on types and type classes; $\operatorname{PM}(A)$ is as in the entry on the entropy of a finite distribution; "dominated" and $\operatorname{D}(p \,\|\, q)$ are as in the entry on relative entropy. $\inf$ is the infimum, and $\ln$ and $\exp$ are the natural logarithm and the exponential function. $A$ is a nonempty finite set and $q \in \operatorname{PM}(A)$. For $E \subseteq \operatorname{PM}(A)$ and a natural number $n$ we abbreviate
$$
P_q^n(t_x \in E) = P_q^n(\{x \in A^n : t_x \in E\}).
$$

**The metric on $\operatorname{PM}(A)$.** For $p, p' \in \operatorname{PM}(A)$ put
$$
\begin{aligned}
&d(p, p') \\
&= \max\{|p(a) - p'(a)| : a \in A\}.
\end{aligned}
$$
By (3)(i) below, $(\operatorname{PM}(A), d)$ is a metric space. We give $\operatorname{PM}(A)$ the metric topology of $d$, and for $E \subseteq \operatorname{PM}(A)$ the interior $\operatorname{Int} E$ and the closure $\overline{E}$ are taken in this space $\operatorname{PM}(A)$.

1. (Upper bound) If $m$ is a real number and $\operatorname{D}(t \,\|\, q) \ge m$ for all $n$-types $t$ that belong to $E$ and are dominated by $q$, then
   $$
   \begin{aligned}
   &P_q^n(t_x \in E) \\
   &\quad \le (n + 1)^{|A|} \exp(-nm).
   \end{aligned}
   $$
   If no $n$-type in $E$ is dominated by $q$, then $P_q^n(t_x \in E) = 0$.
2. (Lower bound) If $t$ is an $n$-type that belongs to $E$ and is dominated by $q$, then
   $$
   P_q^n(t_x \in E) \ge \frac{\exp(-n\operatorname{D}(t \,\|\, q))}{(n + 1)^{|A|}}.
   $$
3. (The metric and types)
   - (i) $d$ is a metric on $\operatorname{PM}(A)$.
   - (ii) For all $p \in \operatorname{PM}(A)$ and all natural numbers $n$ there is an $n$-type $t$ with $d(p, t) < |A|/n$.
   - (iii) If $q(a) > 0$ for all $a \in A$, then every $p \in \operatorname{PM}(A)$ is dominated by $q$, and the function $\operatorname{PM}(A) \to \mathbb{R}$ with value $\operatorname{D}(p \,\|\, q)$ at $p$ is continuous for the usual metric on $\mathbb{R}$.
4. (**Sanov's theorem**) Suppose that $q(a) > 0$ for all $a \in A$, that $\operatorname{Int} E \ne \emptyset$, and that $E \subseteq \overline{\operatorname{Int} E}$. Put
   $$
   J = \inf\{\operatorname{D}(p \,\|\, q) : p \in E\};
   $$
   this is a nonnegative real number. For every positive real number $\delta$ there is a natural number $N$ such that for all natural numbers $n \ge N$ we have $P_q^n(t_x \in E) > 0$ and
   $$
   \Bigl| \frac{1}{n} \ln P_q^n(t_x \in E) + J \Bigr| < \delta.
   $$
   That is, $\frac{1}{n} \ln P_q^n(t_x \in E)$ is defined for all sufficiently large $n$ and converges to $-J$.
:::

## 직관

분포 $q$에서 글자를 많이 뽑으면 글자들의 비율은 $q$에 가까워지기 마련입니다. 그런데도 비율이 $q$에서 떨어진 어떤 집합 $E$에 들 확률은 얼마일까요? 집합 $E$에 든 유형마다 확률이 대략 $\exp(-n\operatorname{D}(t \,\|\, q))$이고, 유형의 개수는 많지 않습니다. 이런 수를 몇 개 더하면 가장 큰 것, 곧 상대 엔트로피가 가장 작은 유형이 합의 크기를 정합니다.

(1)과 (2)는 이 셈을 자연수 $n$ 하나에서 그대로 적은 것이고, $E$에 아무 가정도 두지 않습니다. 극한을 말하려면 가정이 필요합니다. $n$-유형은 $\operatorname{PM}(A)$에 띄엄띄엄 놓인 점들이므로, $E$가 너무 얇으면 $n$이 아무리 커도 유형이 $E$에 들지 않을 수 있습니다. $E$의 내부가 비어 있지 않으면 $n$이 클 때 유형이 $E$에 반드시 들고, $E$의 점마다 내부의 점이 가까이 있으면 하한 $J$에 가까운 값을 내부에서 얻을 수 있습니다.

$q(a) > 0$이라는 가정은 $E$의 모든 점에서 상대 엔트로피가 정해지고, 그것이 점을 따라 연속으로 바뀌게 합니다.

## 증명

:::idea
위의 한계는 유형류의 확률의 어림을 유형의 개수만큼 더한 것이고, 아래의 한계는 유형류 하나만 남긴 것이다. 극한은 하한에 가까운 점을 $E$의 내부에서 찾고, 그 점에 가까운 $n$-유형에 아래의 한계를 쓴다.
:::

:::hint
$p$에 가까운 $n$-유형은 한 글자를 뺀 나머지 글자에서 $n\,p(a)$를 내림하고, 모자란 만큼을 뺀 글자에 몰아 주어 만든다.
:::

:::hint
(4)에서 $E$의 점 $p$가 $\operatorname{D}(p \,\|\, q) < J + \delta/2$를 만족하면, $p$의 가까이에서도 같은 부등식이 성립한다. 그 가까운 곳에 $\operatorname{Int} E$의 점이 있다.
:::

:::proof
[[type-of-a-string|기호열의 유형과 유형류]]의 번호를 "유형의 (4)"처럼, [[probability-of-a-type-class|유형류의 확률]]의 번호를 "유형류의 (3)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼 쓴다. 유형의 (4)의 (ii)에 의해
$$
\begin{aligned}
&P_q^n(t_x \in E) \\
&\quad = \sum_{t \in E \cap \operatorname{PM}_n(A)} P_q^n(\operatorname{Tc}_n(t))
\end{aligned}
$$
이다.

**(1)의 증명.** $q$로 지배되지 않는 $t$의 항은 유형류의 (1)에 의해 $0$이다. 지배되는 $t$의 항은 유형류의 (3)에 의해 $\exp(-n\operatorname{D}(t \,\|\, q)) \le \exp(-nm)$ 이하이다. 항은 $|\operatorname{PM}_n(A)|$개 이하이고, 이 수는 [[number-of-types|유형의 개수]]의 (2)에 의해 $(n + 1)^{|A|}$ 이하이다. 지배되는 $t$가 없으면 모든 항이 $0$이다.

**(2)의 증명.** 항은 모두 $0$ 이상이므로 합은 $t$의 항 $P_q^n(\operatorname{Tc}_n(t))$ 이상이다. 유형류의 (3)을 쓴다.

**(3)의 증명.** (i) $A$가 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해 최댓값이 있다. $d(p, p') \ge 0$이고, $d(p, p') = 0$인 것은 정확히 모든 $a$에서 $p(a) = p'(a)$일 때이며, $d(p, p') = d(p', p)$이다. 모든 $a$에서
$$
\begin{aligned}
|p(a) - p''(a)| &\le |p(a) - p'(a)| \\
&\quad + |p'(a) - p''(a)| \\
&\le d(p, p') + d(p', p'')
\end{aligned}
$$
이므로 삼각부등식이 성립한다.

(ii) $a_1 \in A$를 하나 잡고 $A' = A - \{a_1\}$로 두자. $a \in A'$이면 $t(a) = \lfloor n\,p(a) \rfloor / n$, $t(a_1) = 1 - \sum_{a \in A'} t(a)$로 정한다. [[floor-function|바닥 함수]]의 (1)에 의해 $a \in A'$에서 $0 \le t(a) \le p(a)$이고 $p(a) - t(a) < 1/n$이다. 따라서
$$
t(a_1) - p(a_1) = \sum_{a \in A'} (p(a) - t(a))
$$
는 $0$ 이상이고, $A' = \emptyset$이면 $0$, 아니면 $(|A| - 1)/n$보다 작다. 그러므로 $t$의 값은 $0$ 이상이고 합은 $1$이며, $n\,t(a)$는 모두 정수이다. 곧 $t$는 $n$-유형이고, 모든 $a$에서 $|p(a) - t(a)| < |A|/n$이다.

(iii) $q(a) = 0$인 점이 없으므로 모든 $p$가 지배된다. $z \in [0, 1]$에서 $u_a(z) = -\operatorname{nlog}(z) - z \ln q(a)$로 정한 함수 $u_a : [0, 1] \to \mathbb{R}$는 [[x-log-x-function|함수 −x ln x]]의 (1)과 [[continuity-of-sum-and-product|합과 곱의 연속]]에 의해 연속함수이다. 상대 엔트로피의 (2)와 $\operatorname{H}(p)$의 정의에 의해
$$
\operatorname{D}(p \,\|\, q) = \sum_{a \in A} u_a(p(a))
$$
이다($p(a) = 0$인 점의 항은 $u_a(0) = 0$이다). $p \in \operatorname{PM}(A)$와 $\lambda > 0$을 잡자. $a \in A$마다, $z \in [0, 1]$이고 $|z - p(a)| < 1/j$이면 $|u_a(z) - u_a(p(a))| < \lambda/|A|$인 자연수 $j$가 [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 있다. 그 가운데 [[well-ordering-principle|가장 작은 것]]을 $j_a$라 하고, $j$를 $j_a$($a \in A$)의 최댓값이라 하자. $d(p, p') < 1/j$이면 모든 $a$에서 $|p'(a) - p(a)| < 1/j_a$이므로 $|u_a(p'(a)) - u_a(p(a))| < \lambda/|A|$이고, 이 수들의 최댓값도 $\lambda/|A|$보다 작다. 합의 (4)에 의해
$$
\begin{aligned}
&|\operatorname{D}(p' \,\|\, q) - \operatorname{D}(p \,\|\, q)| \\
&\le \sum_{a \in A} |u_a(p'(a)) - u_a(p(a))| \\
&< \lambda
\end{aligned}
$$
이다. [[continuity-in-metric-spaces|거리공간의 연속]]의 (2)에 의해 주장이 성립한다.

**(4)의 증명.** $\operatorname{Int} E \subseteq E$이므로 $E \ne \emptyset$이고, 상대 엔트로피의 (2)에 의해 $\operatorname{D}(p \,\|\, q) \ge 0$이다. [[infimum-exists|하한의 존재]]의 (4)에 의해 $J$는 실수이고 $J \ge 0$이다. $\delta > 0$을 잡자.

아래쪽 어림을 위한 점을 찾는다. $J + \delta/2$는 하계가 아니므로 $\operatorname{D}(p \,\|\, q) < J + \delta/2$인 $p \in E$가 있다. (3)의 (iii)에 의해 $\rho > 0$이 있어 $d(p, p') < \rho$이면 $\operatorname{D}(p' \,\|\, q) < J + \delta/2$이다. $p \in \overline{\operatorname{Int} E}$이므로 [[closure-in-a-metric-space|거리공간에서의 폐포]]의 (1)에 의해 $d(p, p') < \rho$인 $p' \in \operatorname{Int} E$가 있다. 같은 항목의 (2)와 [[open-ball|열린 공]]의 (2), (3)에 의해 $\rho' > 0$이 있어, $d(p', t) < \rho'$인 모든 $t \in \operatorname{PM}(A)$는 $E$에 들고 $\operatorname{D}(t \,\|\, q) < J + \delta/2$를 만족한다.

$N$을 $N > |A|/\rho'$이고 $N > 32|A|^2/\delta^2$인 자연수라 하고 $n \ge N$이라 하자. $32|A|^2/\delta^2 = 8|A|^2/(\delta/2)^2$이므로 유형의 개수의 (3)에 의해
$$
\frac{|A| \ln(n + 1)}{n} < \frac{\delta}{2}
$$
이다. (3)의 (ii)에 의해 $d(p', t) < |A|/n < \rho'$인 $n$-유형 $t$가 있고, $t \in E$이다. (2)에 의해 $P_q^n(t_x \in E) > 0$이고, [[laws-of-logarithm|로그의 성질]]의 (2), (3)에 의해
$$
\begin{aligned}
&\frac{1}{n}\ln P_q^n(t_x \in E) \\
&\ge -\operatorname{D}(t \,\|\, q) - \frac{|A| \ln(n + 1)}{n} \\
&> -J - \delta
\end{aligned}
$$
이다. 또 $E$의 모든 $n$-유형 $t$에서 $\operatorname{D}(t \,\|\, q) \ge J$이므로 (1)에서 $m = J$로 두면
$$
\begin{aligned}
&\frac{1}{n}\ln P_q^n(t_x \in E) \\
&\le -J + \frac{|A| \ln(n + 1)}{n} < -J + \delta
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[앞면의 비율이 3/5 이상일 확률]
$A = \{0, 1\}$, $q = (1/2, 1/2)$이고 $E = \{p : p(1) \ge 3/5\}$라 합시다. $E$의 내부에는 $p(1) > 3/5$인 점이 모두 들고, $E$의 점은 그런 점으로 얼마든지 가깝게 다가갈 수 있으므로 (4)의 가정이 성립합니다. $E$에서 상대 엔트로피는 $p(1) = 3/5$일 때 가장 작고
$$
J = \tfrac{3}{5}\ln\tfrac{6}{5} + \tfrac{2}{5}\ln\tfrac{4}{5} \approx 0.0201
$$
입니다. $\exp(-200J) \approx 0.0178$이고, 동전을 $200$번 던져 앞면이 $120$번 이상 나올 실제 확률은 약 $0.0028$입니다. 차이가 나는 인수도 $\frac{1}{n}\ln$을 씌우면 $n$이 커질 때 $0$으로 갑니다.
:::

:::example[분포 자신이 드는 집합]
$q \in E$이면 $\operatorname{D}(q \,\|\, q) = 0$이므로 $J = 0$입니다. (4)는 확률이 지수로 작아지지 않는다는 말이 됩니다. 확률이 $1$로 간다는 말은 아닙니다. 공평한 동전에서 $E = \{p : p(1) \ge 1/2\}$이면 $n$이 홀수일 때 확률은 늘 $1/2$입니다.
:::

:::counterexample[유형이 하나도 들지 않는 집합]
공평한 동전에서 $E = \{p\}$, $p(1) = \frac{1}{2}\sqrt{2}$라 합시다. $p(1)$이 무리수이므로 $p$는 어느 $n$에서도 $n$-유형이 아니고, 모든 $n$에서 $P_q^n(t_x \in E) = 0$입니다. 하한 $\operatorname{D}(p \,\|\, q)$는 실수로 정해지지만 확률에 $\ln$을 씌울 수 없습니다. (4)에서 $\operatorname{Int} E \ne \emptyset$이라는 가정이 깨진 경우입니다.
:::

:::counterexample[내부에서 떨어진 점이 있는 집합]
공평한 동전에서 $E = \{p : p(1) \ge 3/4\} \cup \{q\}$라 합시다. $E$의 내부는 비어 있지 않지만 $q$는 $\operatorname{Int} E$의 폐포에 들지 않습니다. 하한은 $q$에서 얻는 $0$입니다. 그런데 $n$이 홀수이면 $q$는 $n$-유형이 아니므로, $n$이 홀수인 자리에서 확률은 앞면의 비율이 $3/4$ 이상일 확률이고, $\frac{1}{n}\ln$을 씌운 값은 $n$이 커질 때 $0$이 아니라 $-(\frac{3}{4}\ln 3 - \ln 2) \approx -0.1308$로 다가갑니다.
:::

## 확인 질문

:::check[$|A| = 1$이면 (4)는 무엇을 말하는가?]
$\operatorname{PM}(A)$의 점이 하나뿐이므로 $\operatorname{Int} E \ne \emptyset$인 $E$는 $\operatorname{PM}(A)$ 전체입니다. 확률은 모든 $n$에서 $1$이고 $J = 0$입니다.
:::

:::check[거리를 $\sum_{a \in A} |p(a) - p'(a)|$로 바꾸면 내부와 폐포가 달라지는가?]
달라지지 않습니다. 이 수를 $d_1(p, p')$으로 쓰면 $d(p, p') \le d_1(p, p') \le |A|\,d(p, p')$입니다. 그래서 한 거리의 열린 공 안에는 중심이 같은 다른 거리의 열린 공이 들고, 두 거리에서 열린집합이 같습니다.
:::

:::check[$E$가 공집합이 아닌 열린집합이면 (4)의 가정이 성립하는가?]
성립합니다($q$의 값은 모두 양수라고 합시다). 이때 $\operatorname{Int} E = E$이므로 $\operatorname{Int} E \ne \emptyset$이고 $E \subseteq \overline{E} = \overline{\operatorname{Int} E}$입니다.
:::
