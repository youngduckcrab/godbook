---
title: 용량의 판정
title_en: A Criterion for Channel Capacity
aliases: [용량에 닿는 입력 분포의 판정, 채널 용량의 필요충분조건, characterization of capacity-achieving input distributions, optimality conditions for channel capacity, compensation identity]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A17", "94A40"]
level: undergrad
summary: 입력 분포 p 가 채널의 용량에 닿는 것은 정확히 모든 행이 출력 분포로 지배되고 행과 출력 분포의 상대 엔트로피가 모두 상호정보량 이하일 때라는 것을 증명한다. 보내는 글자에서는 그 상대 엔트로피가 모두 용량과 같다. 출력 알파벳 위의 분포 하나로 용량을 위에서 누르는 방법과, 용량에 닿는 입력 분포들의 출력 분포가 하나뿐이라는 것도 함께 얻는다.
requires: [set, function, finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, uniform-distribution, integers-modulo-n, entropy-of-a-finite-distribution, concavity-of-entropy, binary-entropy-function, relative-entropy, discrete-memoryless-channel, mutual-information-of-a-channel, channel-capacity]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel.v:20–28, 328–329, 346–347; information_theory/conditional_divergence.v:79–84; probability/divergence.v:84–103"
    checked: original
    note: "입력 분포와 채널의 상호정보량과 용량, 상대 엔트로피의 정의의 근거로 쓴다. 출처는 상대 엔트로피를 지배 조건 없이 알파벳 전체에 걸친 합으로 정의하고(div, 88줄) 성질을 증명할 때 지배된다는 가정을 둔다(101줄). conditional_divergence.v 의 cdiv(81줄)는 두 채널의 행마다의 상대 엔트로피를 입력 분포로 평균한 수이고, 둘째 채널의 행이 모두 q 이면 등식 (1)의 오른쪽과 같은 꼴이다. 이 항목은 지배될 때만 상대 엔트로피를 정하므로 필요 방향에서 행이 출력 분포로 지배된다는 것부터 증명한다. 등식 (1)과 판정 (3)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 행 $W(a, \cdot)$, 출력 분포 $pW$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, $\operatorname{PM}(A)$와 $\operatorname{supp} p$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. "지배된다"와 $\operatorname{D}(p \,\|\, q)$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이고, $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이다. 용량 $\operatorname{Cap}(W)$와 용량에 닿는 입력 분포는 [[channel-capacity|채널 용량]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널, $p \in \operatorname{PM}(A)$는 입력 분포이다.

1. (평균의 등식) $q \in \operatorname{PM}(B)$이고 모든 $a \in \operatorname{supp} p$에서 $W(a, \cdot)$가 $q$로 지배되면, $pW$도 $q$로 지배되고
   $$
   \begin{aligned}
   &\operatorname{I}(p; W) + \operatorname{D}(pW \,\|\, q) \\
   &= \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W(a, \cdot) \,\|\, q)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{I}(p; W)$는 오른쪽의 합 이하이고, 등호가 성립하는 것은 정확히 $q = pW$일 때이다.
2. (위에서 누르기) $q \in \operatorname{PM}(B)$이고 $c$가 실수이며, 모든 $a \in A$에서 $W(a, \cdot)$가 $q$로 지배되고 $\operatorname{D}(W(a, \cdot) \,\|\, q) \le c$이면 $\operatorname{Cap}(W) \le c$이다.
3. (판정) 다음 셋은 서로 같다.
   - (i) $p$는 채널 $W$의 용량에 닿는다. 곧 $\operatorname{I}(p; W) = \operatorname{Cap}(W)$이다.
   - (ii) 모든 $a \in A$에서 $W(a, \cdot)$는 $pW$로 지배되고 $\operatorname{D}(W(a, \cdot) \,\|\, pW) \le \operatorname{I}(p; W)$이다.
   - (iii) 실수 $c$가 있어, 모든 $a \in A$에서 $W(a, \cdot)$는 $pW$로 지배되고 $\operatorname{D}(W(a, \cdot) \,\|\, pW) \le c$이며, $p(a) > 0$이면 $\operatorname{D}(W(a, \cdot) \,\|\, pW) = c$이다.

   이때 (iii)의 $c$는 $\operatorname{Cap}(W)$ 하나뿐이다.
4. (출력 분포는 하나뿐이다) $p$가 채널 $W$의 용량에 닿는다고 하자.
   - (i) $p'$도 채널 $W$의 용량에 닿는 입력 분포이면 $p'W = pW$이다.
   - (ii) $q \in \operatorname{PM}(B)$이고 모든 $a \in A$에서 $W(a, \cdot)$가 $q$로 지배되며 $\operatorname{D}(W(a, \cdot) \,\|\, q) \le \operatorname{Cap}(W)$이면 $q = pW$이다.
   - (iii) $b \in B$에서 $(pW)(b) = 0$인 것은 정확히 모든 $a \in A$에서 $W(a, b) = 0$일 때이다.
:::

:::english
Channels, rows $W(a, \cdot)$ and output distributions $pW$ are as in the entry on finite channels and $n$ uses of a channel; $\operatorname{PM}(A)$ and $\operatorname{supp} p$ are as in the entry on the entropy of a finite probability distribution. "Dominated" and $\operatorname{D}(p \,\|\, q)$ are as in the entry on relative entropy, and $\operatorname{I}(p; W)$ is as in the entry on the mutual information of an input distribution and a channel. The capacity $\operatorname{Cap}(W)$ and capacity-achieving input distributions are as in the entry on channel capacity. Below, $A$, $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, and $p \in \operatorname{PM}(A)$ is an input distribution.

1. (Averaging identity) If $q \in \operatorname{PM}(B)$ and $W(a, \cdot)$ is dominated by $q$ for all $a \in \operatorname{supp} p$, then $pW$ is dominated by $q$ and
   $$
   \begin{aligned}
   &\operatorname{I}(p; W) + \operatorname{D}(pW \,\|\, q) \\
   &= \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W(a, \cdot) \,\|\, q).
   \end{aligned}
   $$
   Hence $\operatorname{I}(p; W)$ is at most the sum on the right, with equality exactly when $q = pW$.
2. (Upper bound) Let $q \in \operatorname{PM}(B)$ and let $c$ be a real number. If for all $a \in A$ the row $W(a, \cdot)$ is dominated by $q$ and $\operatorname{D}(W(a, \cdot) \,\|\, q) \le c$, then $\operatorname{Cap}(W) \le c$.
3. (Criterion) The following three statements are equivalent.
   - (i) $p$ achieves the capacity of the channel $W$, that is, $\operatorname{I}(p; W) = \operatorname{Cap}(W)$.
   - (ii) For all $a \in A$, $W(a, \cdot)$ is dominated by $pW$ and $\operatorname{D}(W(a, \cdot) \,\|\, pW) \le \operatorname{I}(p; W)$.
   - (iii) There is a real number $c$ such that for all $a \in A$ the row $W(a, \cdot)$ is dominated by $pW$ and $\operatorname{D}(W(a, \cdot) \,\|\, pW) \le c$, and $\operatorname{D}(W(a, \cdot) \,\|\, pW) = c$ whenever $p(a) > 0$.

   In that case the only such $c$ in (iii) is $\operatorname{Cap}(W)$.
4. (The output distribution is unique) Suppose that $p$ achieves the capacity of the channel $W$.
   - (i) If $p'$ is also a capacity-achieving input distribution of the channel $W$, then $p'W = pW$.
   - (ii) If $q \in \operatorname{PM}(B)$ and, for all $a \in A$, $W(a, \cdot)$ is dominated by $q$ and $\operatorname{D}(W(a, \cdot) \,\|\, q) \le \operatorname{Cap}(W)$, then $q = pW$.
   - (iii) For $b \in B$ we have $(pW)(b) = 0$ exactly when $W(a, b) = 0$ for all $a \in A$.
:::

## 직관

용량은 입력 분포를 모두 견주어 정한 수이므로, 어떤 입력 분포가 용량에 닿는다고 말하려면 다른 입력 분포가 더 낫지 않다는 것을 보여야 합니다. 이 항목은 그 일을 글자마다의 확인으로 바꿉니다.

상대 엔트로피 $\operatorname{D}(W(a, \cdot) \,\|\, pW)$는 글자 $a$를 보내는 것이 받는 쪽에게 얼마나 또렷한 신호인지를 재는 수입니다. 상호정보량은 이 수를 $p$로 평균한 것입니다. 평균보다 또렷한 글자가 있으면 그 글자를 조금 더 자주 보내서 상호정보량을 키울 수 있습니다. 그래서 가장 좋은 입력 분포에서는 평균보다 또렷한 글자가 없고, 평균이 최댓값과 같으므로 실제로 보내는 글자들은 모두 똑같이 또렷합니다. 덜 또렷한 글자는 보내지 않습니다.

지금 보내지 않는 글자에서는 한 가지 일이 더 생길 수 있습니다. 그 글자를 보내야만 나타나는 출력 글자가 있으면 행이 출력 분포로 지배되지 않아서 상대 엔트로피가 정해지지 않습니다. 이런 글자는 조금만 섞어 보내도 큰 이득이 됩니다. $t$의 비율로 섞을 때 이득에 $-t \ln t$에 비례하는 항이 들어가고, $t$가 작으면 이 항이 $t$에 비례하는 손해를 이기기 때문입니다. 그래서 용량에 닿는 입력 분포에서는 이런 글자가 남아 있을 수 없습니다.

(2)는 반대쪽에서 용량을 누르는 방법입니다. 입력 분포를 하나 시험하면 용량의 아래 어림이 나오고, 모든 행을 지배하는 출력 알파벳 위의 분포 $q$를 하나 시험하면 위 어림이 나옵니다. 둘이 만나면 용량을 안 것입니다.

## 증명

:::idea
(1)은 상대 엔트로피를 엔트로피와 $\ln q(b)$의 평균으로 펴서 더한 것이다. 필요 방향에서는 $p$에 글자 $a_0$ 하나를 $t$의 비율로 섞은 분포를 최댓값과 견주고, $t$를 작게 한다.
:::

:::hint
섞은 분포의 출력 분포를 $q$ 자리에 놓고 (1)을 처음의 $p$에 쓴다.
:::

:::hint
출력 분포가 $0$이던 글자 $b_0$에서는 섞은 뒤의 확률이 $t$에 비례한다. 그 로그는 한없이 작아진다.
:::

:::proof
[[relative-entropy|상대 엔트로피와 깁스 부등식]]의 번호를 "상대 엔트로피의 (2)"처럼, [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 번호를 "정보량의 (2)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (5)"처럼 쓴다. $a \in A$의 행 $W(a, \cdot)$를 $W_a$로 줄여 쓴다.

**(1)의 증명.** $q(b) = 0$이면 모든 $a \in \operatorname{supp} p$에서 $W(a, b) = 0$이므로 $(pW)(b) = 0$이다. 곧 $pW$는 $q$로 지배된다. $S = \operatorname{supp} q$라 하자. $a \in \operatorname{supp} p$이면 $\operatorname{supp} W_a \subseteq S$이고, $S - \operatorname{supp} W_a$에서 $W(a, b) \ln q(b) = 0$이므로 상대 엔트로피의 (2)에 의해
$$
\begin{aligned}
&\operatorname{D}(W_a \,\|\, q) \\
&\quad = -\operatorname{H}(W_a) - \sum_{b \in S} W(a, b) \ln q(b)
\end{aligned}
$$
이다. $p(a)$를 곱해 $\operatorname{supp} p$에서 더하자. $p(a) = 0$인 $a$의 항은 $0$이므로, 합의 (7)에 의해
$$
\begin{aligned}
&\sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W_a \,\|\, q) \\
&= -\sum_{a \in A} p(a) \operatorname{H}(W_a) \\
&\quad - \sum_{b \in S} (pW)(b) \ln q(b)
\end{aligned}
$$
이다. 같은 까닭으로 상대 엔트로피의 (2)에서
$$
\begin{aligned}
&\operatorname{D}(pW \,\|\, q) \\
&= -\operatorname{H}(pW) - \sum_{b \in S} (pW)(b) \ln q(b)
\end{aligned}
$$
이다. 앞의 식에서 뒤의 식을 빼면 오른쪽은 $\operatorname{H}(pW) - \sum_{a \in A} p(a) \operatorname{H}(W_a) = \operatorname{I}(p; W)$이다. 상대 엔트로피의 (2)에 의해 $\operatorname{D}(pW \,\|\, q) \ge 0$이고 $0$인 것은 정확히 $pW = q$일 때이므로 마지막 문장이 나온다.

**(2)의 증명.** $p' \in \operatorname{PM}(A)$이면 (1)에 의해
$$
\begin{aligned}
\operatorname{I}(p'; W) &\le \sum_{a \in \operatorname{supp} p'} p'(a) \operatorname{D}(W_a \,\|\, q) \\
&\le \sum_{a \in \operatorname{supp} p'} p'(a)\,c = c
\end{aligned}
$$
이다. $p'$으로 용량에 닿는 입력 분포를 잡으면 $\operatorname{Cap}(W) \le c$이다.

**(3)의 증명.** (iii)이면 (i)이고 $c = \operatorname{Cap}(W)$이다. 정보량의 (2)에 의해
$$
\begin{aligned}
\operatorname{I}(p; W) &= \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W_a \,\|\, pW) \\
&= \sum_{a \in \operatorname{supp} p} p(a)\,c = c
\end{aligned}
$$
이고, $q = pW$로 둔 (2)에 의해 $\operatorname{Cap}(W) \le c$이다. 따라서 $c = \operatorname{I}(p; W) \le \operatorname{Cap}(W) \le c$이다.

(ii)이면 (iii)이다. $c = \operatorname{I}(p; W)$로 두자. 정보량의 (2)에 의해
$$
\begin{aligned}
&\sum_{a \in \operatorname{supp} p} p(a) \bigl(c - \operatorname{D}(W_a \,\|\, pW)\bigr) \\
&\quad = c - c = 0
\end{aligned}
$$
이고 각 항은 $0$ 이상이다. 합의 (5)의 (iii)에 의해 각 항이 $0$이고, $p(a) > 0$이므로 $\operatorname{D}(W_a \,\|\, pW) = c$이다.

(i)이면 (ii)이다. $c = \operatorname{Cap}(W) = \operatorname{I}(p; W)$, $q = pW$라 하고 $a_0 \in A$를 하나 정하자. $e_0 \in \operatorname{PM}(A)$를 $a_0$에서 $1$, 나머지에서 $0$인 분포라 하자. $0 < t < 1$인 실수 $t$마다 $u_t = (1 - t)p + te_0$로 두면 [[concavity-of-entropy|엔트로피의 오목]]의 (1)에 의해 $u_t \in \operatorname{PM}(A)$이다. 그 출력 분포를 $v_t$라 하면 모든 $b$에서
$$
v_t(b) = (1 - t)\,q(b) + t\,W(a_0, b)
$$
이다. $v_t(b) = 0$이면 $q(b) = 0$이고 $W(a_0, b) = 0$이다. $q(b) = 0$이면 모든 $a \in \operatorname{supp} p$에서 $W(a, b) = 0$이므로, $W_{a_0}$와 모든 $a \in \operatorname{supp} p$의 $W_a$는 $v_t$로 지배된다. $\operatorname{supp} u_t = \operatorname{supp} p \cup \{a_0\}$이다.

$p$와 $v_t$에 (1)을 쓰면 $\sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W_a \,\|\, v_t) = c + \operatorname{D}(q \,\|\, v_t) \ge c$이다. 이것과, $u_t$에 쓴 정보량의 (2)에 의해
$$
\begin{aligned}
c &\ge \operatorname{I}(u_t; W) \\
&= \sum_{a \in \operatorname{supp} u_t} u_t(a) \operatorname{D}(W_a \,\|\, v_t) \\
&= (1 - t) \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W_a \,\|\, v_t) \\
&\quad + t \operatorname{D}(W_{a_0} \,\|\, v_t) \\
&\ge (1 - t)c + t \operatorname{D}(W_{a_0} \,\|\, v_t)
\end{aligned}
$$
이다. $t > 0$이므로 모든 $0 < t < 1$에서 $\operatorname{D}(W_{a_0} \,\|\, v_t) \le c$이다. 이것을 (가)라 하자. $T = \operatorname{supp} W_{a_0}$라 하면 상대 엔트로피의 (2)에 의해
$$
\begin{aligned}
&\operatorname{D}(W_{a_0} \,\|\, v_t) = -\operatorname{H}(W_{a_0}) \\
&\qquad - \sum_{b \in T} W(a_0, b) \ln v_t(b)
\end{aligned}
$$
이다. 이것을 (나)라 하자. $0 < v_t(b) \le 1$이므로 $-\ln v_t(b) \ge 0$이다.

**지배된다.** $W_{a_0}$가 $q$로 지배되지 않는다고 하자. 그러면 $q(b_0) = 0$이고 $w = W(a_0, b_0) > 0$인 $b_0$가 있고 $v_t(b_0) = tw$이다. [[laws-of-logarithm|로그의 성질]]의 (5)에 의해, $0 < x < \delta$이면 $\ln x < -(c + \operatorname{H}(W_{a_0}))/w$인 실수 $\delta > 0$이 있다. $t = \min\{1/2, \delta/(2w)\}$로 두면 $0 < t < 1$이고 $tw < \delta$이다. (나)에서 $b_0$ 아닌 $b$의 항은 $0$ 이상을 더하므로
$$
\begin{aligned}
&\operatorname{D}(W_{a_0} \,\|\, v_t) \\
&\quad \ge -\operatorname{H}(W_{a_0}) - w \ln (tw) \\
&\quad > -\operatorname{H}(W_{a_0}) + c + \operatorname{H}(W_{a_0}) \\
&\quad = c
\end{aligned}
$$
이다. 이것은 (가)와 모순이다.

**상대 엔트로피가 $c$ 이하이다.** 이제 $b \in T$이면 $q(b) > 0$이다. $v_t(b) \le q(b) + tW(a_0, b)$이므로 [[natural-logarithm|자연로그]]의 (3), (6)과 로그의 성질의 (1)에 의해
$$
\begin{aligned}
&\ln v_t(b) \\
&\quad \le \ln q(b) + \ln\Bigl(1 + \frac{t\,W(a_0, b)}{q(b)}\Bigr) \\
&\quad \le \ln q(b) + \frac{t\,W(a_0, b)}{q(b)}
\end{aligned}
$$
이다. $K = \sum_{b \in T} W(a_0, b)^2/q(b)$로 두고 (나)에 넣으면, 상대 엔트로피의 (2)와 (가)에 의해 모든 $0 < t < 1$에서
$$
\begin{aligned}
\operatorname{D}(W_{a_0} \,\|\, q) - tK &\le \operatorname{D}(W_{a_0} \,\|\, v_t) \\
&\le c
\end{aligned}
$$
이다. $K$는 $t$에 달려 있지 않은 $0$ 이상의 수이다. $\operatorname{D}(W_{a_0} \,\|\, q) > c$라면 그 차보다 $tK$가 작은 $t$에서 모순이므로 $\operatorname{D}(W_{a_0} \,\|\, q) \le c$이다. $a_0$는 아무 원소였으므로 (ii)가 성립한다.

**(4)의 증명.** (ii)부터 보인다. (1)을 $p$와 $q$에 쓰면
$$
\begin{aligned}
&\operatorname{Cap}(W) + \operatorname{D}(pW \,\|\, q) \\
&\quad = \sum_{a \in \operatorname{supp} p} p(a) \operatorname{D}(W_a \,\|\, q) \\
&\quad \le \operatorname{Cap}(W)
\end{aligned}
$$
이다. 그래서 $\operatorname{D}(pW \,\|\, q) \le 0$이고, 상대 엔트로피의 (2)에 의해 $pW = q$이다. (i) $p'$에 대한 (3)의 (ii)에 의해 $q = p'W$는 (ii)의 가정을 만족한다. (iii) (3)의 (ii)에 의해 모든 $W_a$가 $pW$로 지배되므로 $(pW)(b) = 0$이면 모든 $a$에서 $W(a, b) = 0$이다. 역은 출력 분포의 정의이다.
:::

## 예시와 반례

:::example[가운데 글자를 보내지 않는 채널]
$A = \{1, 2, 3\}$, $B = \{1, 2\}$이고 행이 차례로 $(1, 0)$, $(1/2, 1/2)$, $(0, 1)$인 채널을 봅시다. 글자 $2$는 아무것도 알려 주지 않을 것 같으니 $p = (1/2, 0, 1/2)$을 시험합니다. 출력 분포는 $(1/2, 1/2)$이고, 세 행의 상대 엔트로피는 차례로 $\ln 2$, $0$, $\ln 2$입니다. 보내는 글자에서는 모두 $\ln 2$이고 보내지 않는 글자에서는 그 이하이므로, (3)의 (iii)에 의해 $p$는 용량에 닿고 용량은 $\ln 2$입니다. 균등한 입력 분포의 상호정보량은 $\ln 2 - \frac{1}{3} \ln 2 = \frac{2}{3} \ln 2$로 용량보다 작습니다.
:::

:::example[위와 아래에서 좁히기]
오류가 $1/2$인 Z 채널의 행은 $(1, 0)$과 $(1/2, 1/2)$입니다. 균등한 입력 분포를 시험하면 출력 분포가 $(3/4, 1/4)$이고 상호정보량은 $\operatorname{h}(1/4) - \frac{1}{2} \ln 2 \approx 0.2158$입니다. 같은 $q = (3/4, 1/4)$을 (2)에 넣으면 두 행의 상대 엔트로피가 $\ln \frac{4}{3} \approx 0.2877$과 $\frac{1}{2} \ln \frac{4}{3} \approx 0.1438$이므로
$$
0.2157 < \operatorname{Cap}(W) < 0.2877
$$
입니다. 두 상대 엔트로피가 다르므로 균등한 입력 분포는 용량에 닿지 않습니다. 글자 $0$이 더 또렷하므로 $0$을 더 자주 보내는 쪽이 낫습니다. $q = (4/5, 1/5)$로 바꾸면 두 수가 모두 $\ln \frac{5}{4}$가 되고, 이것은 $p = (3/5, 2/5)$의 출력 분포이므로 용량은 $\ln \frac{5}{4} \approx 0.2231$입니다.
:::

:::counterexample[보내는 글자에서만 확인한 경우]
첫째 예의 채널에서 늘 $1$만 보내는 입력 분포 $p = (1, 0, 0)$을 봅시다. 출력 분포는 $(1, 0)$이고, 보내는 글자는 $1$뿐이며 그 상대 엔트로피는 $0$입니다. 보내는 글자에서는 상대 엔트로피가 모두 같습니다. 그러나 $\operatorname{I}(p; W) = 0$이므로 $p$는 용량에 닿지 않습니다. 글자 $2$와 $3$의 행이 출력 분포로 지배되지 않아서 (3)의 조건이 깨집니다.
:::

## 확인 질문

:::check[$|A| = 1$이면 (3)은 무엇을 말하는가?]
입력 분포는 하나뿐이고 그 출력 분포는 하나뿐인 행입니다. 상대 엔트로피는 $0$이므로 (iii)이 $c = 0$으로 성립하고 용량은 $0$입니다.
:::

:::check[상대 엔트로피가 용량과 같은 글자는 모두 보내야 하는가?]
아닙니다. (3)의 (iii)은 보내는 글자에서 같다는 것이지 그 역이 아닙니다. 행이 $(1, 0)$, $(1, 0)$, $(0, 1)$인 채널에서 $p = (1/2, 0, 1/2)$은 용량에 닿고, 보내지 않는 글자 $2$의 상대 엔트로피도 $\ln 2$입니다.
:::

:::check[이진 대칭 채널에서 균등한 입력 분포가 용량에 닿는다는 것을 (3)으로 보이려면 무엇을 계산하는가?]
출력 분포가 $(1/2, 1/2)$이므로 두 행은 늘 지배됩니다. 상대 엔트로피의 (3)에 의해 두 상대 엔트로피는 모두 $\ln 2 - \operatorname{h}(e)$이므로 (iii)이 성립합니다. 여기서 $e$는 오류 확률입니다.
:::

:::check[(4)는 용량에 닿는 입력 분포가 하나뿐이라는 말인가?]
아닙니다. 하나뿐인 것은 출력 분포입니다. 두 행이 같으면 그 두 글자의 확률을 서로 옮겨도 출력 분포와 상호정보량이 그대로이므로, 용량에 닿는 입력 분포가 여럿일 수 있습니다.
:::
