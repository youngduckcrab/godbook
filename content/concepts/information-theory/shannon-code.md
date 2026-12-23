---
title: 섀넌 부호
title_en: Shannon Code
aliases: [섀넌의 부호화, 섀넌 길이, Shannon code, Shannon–Fano code lengths, noiseless coding theorem for symbol codes]
kind: theorem
proof: full
field: information-theory
msc: ["94A45", "94A17"]
level: undergrad
summary: 확률 p(a)인 글자에 p(a)의 역수의 로그를 올림한 길이를 주면 크래프트 부등식이 성립하므로 그 길이의 접두 부호가 있고, 그 평균 부호어 길이는 엔트로피가 주는 아래 한계보다 1 이상 크지 않다. 확률이 0 인 글자가 있을 때에는 길이를 고쳐서 한계에 1 을 더한 값 이하로 만들 수 있고, 확률이 한 글자에 몰려 있으면 그 값보다 더 줄일 수 없다.
requires: [set, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, natural-logarithm, power-of-a-real-number, real-power, sum-over-a-finite-set, floor-function, string-of-symbols, prefix-codes-and-unique-decodability, kraft-mcmillan-inequality, kraft-converse, entropy-of-a-finite-distribution, bounds-of-entropy, average-codeword-length-lower-bound]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, Theorem 4.4 의 2 와 식 (4.24), p.39; Theorem 4.4 의 증명과 식 (4.27)–(4.30), p.40"
    checked: original
    note: "출처는 부호 알파벳이 {0, 1} 일 때 (4.24)의 두 부등식을 만족하는 접두 부호가 있다고 진술한다. 부호어는 확률이 큰 글자부터 늘어놓고 앞의 확률들의 합을 이진법으로 펼친 앞자리로 정하며, 길이는 (4.28)의 ⌈I₂(a)⌉ 이다. 확률이 0 인 글자에서는 I₂(a) 가 정해지지 않는데 출처의 증명은 이 경우를 따로 다루지 않는다. 이 항목은 부호어의 길이만 정하고 크래프트 부등식의 역으로 접두 부호를 얻으며, 확률이 0 인 글자가 있는 경우를 (2)의 (ii)와 (3)에서 나누어 다룬다."
  - ref: infotheo-rocq-formalization
    loc: "정의 is_shannon_fano, information_theory/shannon_fano.v:43–44; 보조정리 shannon_fano_is_kraft, information_theory/shannon_fano.v:60–81; 보조정리 shannon_fano_average_entropy, information_theory/shannon_fano.v:102–129"
    checked: original
    note: "출처는 확률이 모두 0 이 아니라고 가정하고, 부호어의 길이가 올림한 값인 단사인 부호가 크래프트 부등식을 만족한다는 것과, 부호 알파벳의 크기가 2 일 때 평균 길이가 엔트로피에 1 을 더한 값보다 작다는 것을 증명한다. (2)의 (i)의 부등식과 (iii)의 둘째 부등식의 증명이 이것과 같은 셈이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호, 부호어, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이고, 크래프트 합 $\operatorname{Kr}(c)$는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 것이다. $\operatorname{PM}(A)$, $\operatorname{supp} p$, $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 평균 부호어 길이 $\operatorname{Len}_p(c)$는 [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 것이다. 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, 정수 $k$에 대한 $d^k$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$A$, $B$는 공집합이 아닌 유한집합이고 $d = |B| \ge 2$이며 $p \in \operatorname{PM}(A)$이다.

**올림한 길이.** 양의 실수 $t$에 대하여 정수
$$
\operatorname{shl}_d(t) = -\left\lfloor \frac{\ln t}{\ln d} \right\rfloor
$$
를 $t$의 ($d$에 대한) **섀넌 길이**(Shannon length)라 한다. 아래 (1)에 의해 이것은 $-\ln t/\ln d$ 이상인 정수 가운데 가장 작은 것이다.

**섀넌 부호.** 접두 부호 $c : A \to B^*$가 $p$의 **섀넌 부호**(Shannon code)인 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $\operatorname{len}(c(a)) = \operatorname{shl}_d(p(a))$일 때이다. 확률이 $0$인 글자의 부호어 길이에는 조건이 없다.

다음이 성립한다.

1. (섀넌 길이) $t$가 양의 실수라 하자.
   - (i) 정수 $k$에 대하여, $d^{-k} \le t$인 것은 정확히 $\operatorname{shl}_d(t) \le k$일 때이다.
   - (ii) $-\dfrac{\ln t}{\ln d} \le \operatorname{shl}_d(t) < -\dfrac{\ln t}{\ln d} + 1$이다. 왼쪽 등호가 성립하는 것은 정확히 $t = d^{-k}$인 정수 $k$가 있을 때이고, 그 $k$는 $\operatorname{shl}_d(t)$이다.
   - (iii) $t \le 1$이면 $\operatorname{shl}_d(t) \ge 0$이고, $\operatorname{shl}_d(t) = 0$인 것은 $t \le 1$인 $t$ 가운데 $t = 1$뿐이다.
2. (섀넌 부호) $K_0 = \sum_{a \in \operatorname{supp} p} d^{-\operatorname{shl}_d(p(a))}$라 하자.
   - (i) $K_0 \le 1$이다. 등호가 성립하는 것은 정확히 모든 $a \in \operatorname{supp} p$에서 $p(a) = d^{-k}$인 정수 $k$가 있을 때이다.
   - (ii) $p$의 섀넌 부호가 있는 것은 정확히 $\operatorname{supp} p = A$이거나 $K_0 < 1$일 때이다. 특히 모든 $a \in A$에서 $p(a) > 0$이면 섀넌 부호가 있다.
   - (iii) $c$가 $p$의 섀넌 부호이면
     $$
     \begin{aligned}
     \frac{\operatorname{H}(p)}{\ln d} &\le \operatorname{Len}_p(c) \\
     &< \frac{\operatorname{H}(p)}{\ln d} + 1
     \end{aligned}
     $$
     이다.
3. (모든 분포)
   - (i) $\operatorname{Len}_p(c) \le \dfrac{\operatorname{H}(p)}{\ln d} + 1$인 접두 부호 $c : A \to B^*$가 있고, 이 부등식을 만족하는 일의 복호 가능한 글자 부호도 있다.
   - (ii) $|A| \ge 2$이고 $p(a_0) = 1$인 $a_0 \in A$가 있으면, 모든 접두 부호 $c : A \to B^*$에서 $\operatorname{Len}_p(c) \ge 1 = \dfrac{\operatorname{H}(p)}{\ln d} + 1$이다.
   - (iii) (ii)의 가정이 성립하지 않으면 $\operatorname{Len}_p(c) < \dfrac{\operatorname{H}(p)}{\ln d} + 1$인 접두 부호 $c : A \to B^*$가 있다.
:::

:::english
Symbol codes, codewords, prefix codes and unique decodability are as in the entry on prefix codes and unique decodability; $\operatorname{Kr}(c)$, $\operatorname{PM}(A)$, $\operatorname{supp} p$, $\operatorname{H}(p)$ and the average codeword length $\operatorname{Len}_p(c)$ are as in their own entries, and $\lfloor x \rfloor$ is the floor of $x$. $A$ and $B$ are non-empty finite sets, $d = |B| \ge 2$ and $p \in \operatorname{PM}(A)$.

For a real number $t > 0$ the Shannon length of $t$ is the integer $\operatorname{shl}_d(t) = -\lfloor \ln t/\ln d \rfloor$. A prefix code $c : A \to B^*$ is a Shannon code for $p$ if $\operatorname{len}(c(a)) = \operatorname{shl}_d(p(a))$ for all $a \in \operatorname{supp} p$; nothing is required of letters of probability $0$.

1. Let $t > 0$. (i) For an integer $k$, $d^{-k} \le t$ if and only if $\operatorname{shl}_d(t) \le k$. (ii) $-\ln t/\ln d \le \operatorname{shl}_d(t) < -\ln t/\ln d + 1$, with equality on the left if and only if $t = d^{-k}$ for some integer $k$, which is then $\operatorname{shl}_d(t)$. (iii) If $t \le 1$ then $\operatorname{shl}_d(t) \ge 0$, with equality only for $t = 1$.
2. Let $K_0 = \sum_{a \in \operatorname{supp} p} d^{-\operatorname{shl}_d(p(a))}$. (i) $K_0 \le 1$, with equality if and only if every $p(a)$ with $a \in \operatorname{supp} p$ has the form $d^{-k}$ with $k$ an integer. (ii) A Shannon code for $p$ exists if and only if $\operatorname{supp} p = A$ or $K_0 < 1$. (iii) Every Shannon code $c$ for $p$ satisfies $\operatorname{H}(p)/\ln d \le \operatorname{Len}_p(c) < \operatorname{H}(p)/\ln d + 1$.
3. (i) There is a prefix code $c : A \to B^*$ with $\operatorname{Len}_p(c) \le \operatorname{H}(p)/\ln d + 1$, and there is also a uniquely decodable symbol code satisfying this inequality. (ii) If $|A| \ge 2$ and $p(a_0) = 1$ for some $a_0 \in A$, then every prefix code $c : A \to B^*$ satisfies $\operatorname{Len}_p(c) \ge 1 = \operatorname{H}(p)/\ln d + 1$. (iii) If the hypothesis of (ii) fails, there is a prefix code $c : A \to B^*$ with $\operatorname{Len}_p(c) < \operatorname{H}(p)/\ln d + 1$.
:::

## 직관

평균 부호어 길이를 한계까지 줄이려면 확률이 $p(a)$인 글자에 길이 $-\ln p(a)/\ln d$인 부호어를 주어야 했습니다. 이 수는 대개 정수가 아니므로 올림합니다. 올림하면 부호어가 차지하는 자리는 확률보다 작거나 같아지므로 합이 $1$을 넘지 않고, 크래프트 부등식의 역이 접두 부호를 만들어 줍니다. 길이마다 늘어난 양이 $1$보다 작으므로 평균도 $1$보다 적게 늘어납니다.

확률이 $0$인 글자에는 올림할 길이가 없습니다. 그런 글자의 부호어는 평균에 영향을 주지 않으니 아주 길게 주면 되는데, 그러려면 빈자리가 조금이라도 있어야 합니다. 빈자리가 없는 것은 올림할 필요가 없던 경우, 곧 양수인 확률이 모두 $d^{-k}$ 꼴인 경우뿐입니다. 그때는 어느 한 글자의 부호어를 한 자리 늘여 빈자리를 만듭니다. 이 때문에 평균이 그 글자의 확률만큼 늘어납니다.

그 글자의 확률이 $1$이면 늘어나는 양이 꼭 $1$입니다. (3)의 (ii)는 이것이 서툰 방법 탓이 아님을 말합니다. 늘 같은 글자만 나와도, 다른 글자가 목록에 있으면 그 글자의 부호어를 빈 기호열로 둘 수 없습니다.

## 증명

:::idea
$d^{-\operatorname{shl}_d(p(a))} \le p(a)$이므로 더하면 $1$ 이하이다. 크래프트 부등식의 역을 써서 접두 부호를 얻고, 길이의 어림에 $p(a)$를 곱해 더한다. 확률이 $0$인 글자가 있으면, 남은 몫 $1 - K_0$을 그 글자들에 나누어 준다. 남은 몫이 없으면 확률이 양수인 글자 하나의 길이를 $1$ 늘여 몫을 만든다.
:::

:::hint
$d^{-k} \le t$를 로그로 고쳐 쓰면 $-k \le \ln t/\ln d$이다. 정수 $-k$가 실수 $x$ 이하라는 것과 $\lfloor x \rfloor$ 이하라는 것은 같다.
:::

:::hint
확률이 $0$인 글자가 $m$개이고 남은 몫이 $r > 0$이면, 그 글자들의 길이 $k$는 $m d^{-k} \le r$이 되게 잡으면 된다. (1)의 (i)을 $t = r/m$에 써 보자.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 번호를 "아래 한계의 (3)"처럼 쓴다. $d \ge 2$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln d > 0$이다. $x = \ln t/\ln d$로 쓴다.

**(1)의 증명.** (i) 양수의 실수 거듭제곱의 (4)의 (i)에 의해 $\ln(d^{-k}) = -k \ln d$이다. 자연로그의 (3)에 의해 $d^{-k} \le t$인 것은 정확히 $-k\ln d \le \ln t$일 때이고, $\ln d > 0$이므로 정확히 $-k \le x$일 때이다. 바닥 함수의 (1)의 (i)에 의해 이것은 정확히 $-k \le \lfloor x \rfloor$일 때, 곧 $\operatorname{shl}_d(t) \le k$일 때이다. (ii) 바닥 함수의 (1)의 $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$에 $-1$을 곱하면 $-\lfloor x \rfloor - 1 < -x \le -\lfloor x \rfloor$이고, 이것이 두 부등식이다. 왼쪽 등호가 성립하면 $\ln t = -\operatorname{shl}_d(t)\ln d$이므로 자연로그의 (3)에 의해 $t = d^{-\operatorname{shl}_d(t)}$이다. 거꾸로 $k$가 정수이고 $t = d^{-k}$이면 $x = -k$는 정수이므로 바닥 함수의 (3)에 의해 $\lfloor x \rfloor = -k$이고 $\operatorname{shl}_d(t) = k = -x$이다. (iii) $t \le 1$이면 $\ln t \le 0$이므로 $-x \ge 0$이고, (ii)에 의해 $\operatorname{shl}_d(t) \ge -x \ge 0$이다. $\operatorname{shl}_d(t) = 0$이면 (i)에 의해 $1 = d^0 \le t$이므로 $t = 1$이고, $\operatorname{shl}_d(1) = -\lfloor 0 \rfloor = 0$이다.

이하 $S = \operatorname{supp} p$라 하고, $a \in S$에서 $\sigma(a) = \operatorname{shl}_d(p(a))$로 쓴다. $0 < p(a) \le 1$이므로 (1)의 (iii)에 의해 $\sigma(a) \ge 0$이다. 합의 (5)의 (iii)에 의해 $\sum_{a \in S} p(a) = 1$이다.

**(2)의 (i).** (1)의 (i)에 $k = \operatorname{shl}_d(t)$를 넣으면 모든 $a \in S$에서 $d^{-\sigma(a)} \le p(a)$이다. 더하면 $K_0 \le \sum_{a \in S} p(a) = 1$이다. $K_0 = 1$이면 $0$ 이상인 수 $p(a) - d^{-\sigma(a)}$들의 합이 $0$이므로 합의 (1)의 (iii)과 (5)의 (iii)에 의해 모두 $0$이고, $p(a) = d^{-\sigma(a)}$이다. 거꾸로 모든 $a \in S$에서 $p(a)$가 정수 $k$에 대한 $d^{-k}$ 꼴이면 (1)의 (ii)에 의해 $p(a) = d^{-\sigma(a)}$이므로 $K_0 = 1$이다.

**빈자리 채우기.** $\ell : S \to \mathbb{Z}$가 값이 모두 $0$ 이상인 함수이고 $K = \sum_{a \in S} d^{-\ell(a)} < 1$이라 하자. 그러면 모든 $a \in S$에서 $\operatorname{len}(c(a)) = \ell(a)$인 접두 부호 $c : A \to B^*$가 있음을 보인다. $Z = A - S$라 하자. $Z = \emptyset$이면 [[kraft-converse|크래프트 부등식의 역]]의 (2)를 쓰면 된다. $Z \ne \emptyset$이라 하고 $m = |Z| \ge 1$, $t = (1 - K)/m$으로 두자. $0 \le K < 1$이므로 $0 < t \le 1$이고, (1)의 (iii)에 의해 정수 $k = \operatorname{shl}_d(t)$는 $0$ 이상이며 (1)의 (i)에 의해 $d^{-k} \le t$이다. $a \in Z$에서 $\ell(a) = k$로 두어 $\ell$을 $A$로 넓히면, 합의 (4)의 (iv)와 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{a \in A} d^{-\ell(a)} &= K + m d^{-k} \\
&\le K + (1 - K) = 1
\end{aligned}
$$
이다. 크래프트 부등식의 역의 (2)에 의해 길이가 $\ell$인 접두 부호가 있다.

**(2)의 (ii).** $S = A$이면 (i)과 크래프트 부등식의 역의 (2)에 의해 섀넌 부호가 있다. $K_0 < 1$이면 $\ell = \sigma$에 빈자리 채우기를 쓴다. 거꾸로 $S \ne A$이고 섀넌 부호 $c$가 있다고 하자. $b \in A - S$를 잡으면, 크래프트 합의 항이 모두 양수이므로 합의 (5)와 크래프트–맥밀런 부등식의 (2)의 (ii)에 의해
$$
\begin{aligned}
K_0 &< K_0 + d^{-\operatorname{len}(c(b))} \\
&\le \operatorname{Kr}(c) \le 1
\end{aligned}
$$
이다.

**(2)의 (iii).** 왼쪽 부등식은 아래 한계의 (3)이다. 오른쪽을 보이자. (1)의 (ii)에 의해 모든 $a \in S$에서 $p(a)\,\sigma(a) < p(a)\left(-\frac{\ln p(a)}{\ln d} + 1\right)$이다. $S$는 공집합이 아니므로 더하면
$$
\begin{aligned}
\sum_{a \in S} p(a)\,\sigma(a) < {}& \frac{-\sum_{a \in S} p(a) \ln p(a)}{\ln d} \\
&+ \sum_{a \in S} p(a)
\end{aligned}
$$
이다(차가 모두 양수인 유한 개의 항의 합은 합의 (5)의 (iii)에 의해 그 가운데 한 항 이상이므로 양수이다). 왼쪽은 아래 한계의 (1)의 (i)에 의해 $\operatorname{Len}_p(c)$이고, 오른쪽은 엔트로피의 (1)의 (iii)에 의해 $\operatorname{H}(p)/\ln d + 1$이다.

**한 글자를 늘이기.** $S \ne A$이고 $K_0 = 1$이라 하고 $b \in S$라 하자. $\operatorname{Len}_p(c) = \operatorname{H}(p)/\ln d + p(b)$인 접두 부호 $c$가 있음을 보인다. (2)의 (i)과 (1)의 (ii)에 의해 모든 $a \in S$에서 $\sigma(a) = -\ln p(a)/\ln d$이므로 $\sum_{a \in S} p(a)\,\sigma(a) = \operatorname{H}(p)/\ln d$이다. $\ell(b) = \sigma(b) + 1$, $b$가 아닌 $a \in S$에서 $\ell(a) = \sigma(a)$로 두면
$$
\begin{aligned}
&\sum_{a \in S} d^{-\ell(a)} \\
&\quad = 1 - d^{-\sigma(b)}(1 - d^{-1}) < 1
\end{aligned}
$$
이다. 빈자리 채우기로 얻은 접두 부호 $c$에서 $\operatorname{Len}_p(c) = \sum_{a \in S} p(a)\,\ell(a) = \operatorname{H}(p)/\ln d + p(b)$이다.

**(3)의 증명.** 섀넌 부호가 있으면 (2)의 (iii)에 의해 (i)의 접두 부호와 (iii)의 접두 부호가 있다. 섀넌 부호가 없으면 (2)의 (i), (ii)에 의해 $S \ne A$이고 $K_0 = 1$이다. $S$는 공집합이 아니므로 $b \in S$를 하나 잡고 '한 글자를 늘이기'를 쓴다. $p(b) \le 1$이므로 (i)의 접두 부호가 있다. (iii)을 보이려고 (ii)의 가정이 성립하지 않는다고 하자. $\emptyset \ne S \ne A$이므로 $|A| \ge 2$이고, 따라서 $p(b) < 1$이어서 $\operatorname{Len}_p(c) < \operatorname{H}(p)/\ln d + 1$이다.

(i)의 일의 복호 가능한 글자 부호를 보자. $|A| \ge 2$이면 접두 부호와 일의 복호 가능성의 (3)의 (ii)에 의해 위의 접두 부호가 일의 복호 가능하다. $A = \{a\}$이면 $B$의 원소 $\beta$를 하나 잡아 $c(a) = \langle \beta \rangle$로 둔다. 같은 항목의 (3)의 (iii)에 의해 $c$는 일의 복호 가능하고 $\operatorname{Len}_p(c) = 1$이며, $\operatorname{H}(p) \ge 0$이므로 부등식이 성립한다.

(ii) $p(a_0) = 1$이면 [[bounds-of-entropy|엔트로피의 범위]]의 (1)에 의해 $\operatorname{H}(p) = 0$이고, $|A| \ge 2$이므로 아래 한계의 (1)의 (ii)에 의해 모든 접두 부호 $c$에서 $\operatorname{Len}_p(c) \ge 1$이다.
:::

## 예시와 반례

예시에서 $B = \{0, 1\}$이고, 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 씁니다.

:::example[확률 1/2, 1/3, 1/6 의 섀넌 부호]
$2^{-1} \le \frac{1}{2}$, $2^{-2} \le \frac{1}{3} < 2^{-1}$, $2^{-3} \le \frac{1}{6} < 2^{-2}$이므로 섀넌 길이는 $1, 2, 3$입니다. 부호어 $0$, $10$, $110$이 섀넌 부호이고 평균 부호어 길이는
$$
\tfrac{1}{2} + \tfrac{2}{3} + \tfrac{3}{6} = \tfrac{5}{3}
$$
입니다. $K_0 = \frac{7}{8}$이므로 자리가 남습니다. 실제로 셋째 부호어를 $11$로 줄여도 접두 부호이고, 그때 평균은 $\frac{3}{2}$입니다. 섀넌 부호의 평균 부호어 길이가 접두 부호 가운데 가장 짧은 것은 아닙니다.
:::

:::example[한 글자를 늘이는 경우: 1/2, 1/2, 0]
확률이 양수인 두 글자의 섀넌 길이가 $1, 1$이고 $K_0 = 1$이므로 섀넌 부호는 없습니다. 첫째 글자의 길이를 $2$로 늘이면 $\frac{1}{4} + \frac{1}{2} = \frac{3}{4}$이고 남은 $\frac{1}{4}$을 셋째 글자에 줄 수 있습니다. 길이 $2, 1, 2$인 접두 부호 $10$, $0$, $11$의 평균은 $\frac{2}{2} + \frac{1}{2} = \frac{3}{2}$이고, 이것은 비트로 센 엔트로피 $1$에 늘인 글자의 확률 $\frac{1}{2}$을 더한 값입니다.
:::

:::counterexample[드문 글자의 부호어가 쓸데없이 길어진다: 99/100, 1/100]
섀넌 길이는 $1$과 $7$입니다($2^{-7} \le \frac{1}{100} < 2^{-6}$). 평균은 $\frac{99}{100} + \frac{7}{100} = \frac{53}{50}$입니다. 글자가 둘뿐이므로 부호어를 $0$, $1$로 하면 평균이 $1$로 줄고, 드문 글자의 부호어는 일곱 자리에서 한 자리로 줄어듭니다.
:::

:::counterexample[1 보다 적은 손해를 바랄 수 없는 분포: 1, 0]
글자가 둘이고 확률이 $1$과 $0$이면 엔트로피는 $0$입니다. 접두 부호의 부호어는 둘 다 빈 기호열이 아니므로 평균 부호어 길이는 $1$ 이상입니다. (3)의 (i)에서 등호를 뺄 수 없는 까닭입니다.
:::

## 확인 질문

:::check[올림 대신 내림한 길이를 쓰면 어떻게 되는가?]
부호어가 차지하는 자리가 확률 이상이 되므로, 양수인 확률 가운데 하나라도 $d^{-k}$ 꼴이 아니면 크래프트 합이 $1$을 넘습니다. 예컨대 세 글자의 확률이 모두 $\frac{1}{3}$이고 $d = 2$이면 $1 < \ln 3/\ln 2 < 2$이므로 내림한 길이는 모두 $1$이고 합은 $\frac{3}{2}$입니다. 그런 길이의 접두 부호는 없습니다.
:::

:::check[글자가 하나뿐인 분포의 섀넌 부호는 무엇인가?]
그 글자의 확률이 $1$이므로 섀넌 길이는 $0$이고, 섀넌 부호는 부호어가 $\varepsilon$인 접두 부호 하나입니다. 평균 부호어 길이는 $0$이고 (2)의 (iii)은 $0 \le 0 < 1$입니다. 이 글자 부호는 일의 복호 가능하지 않으므로, (3)의 (i)의 일의 복호 가능한 글자 부호는 따로 만들어야 합니다.
:::
