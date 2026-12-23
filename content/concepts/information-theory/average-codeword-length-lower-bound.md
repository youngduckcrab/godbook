---
title: 평균 부호어 길이의 아래 한계
title_en: Lower Bound for the Average Codeword Length
aliases: [평균 부호어 길이, 평균 길이, average codeword length, expected codeword length, entropy bound for symbol codes]
kind: theorem
proof: full
field: information-theory
msc: ["94A45", "94A17"]
level: undergrad
summary: 글자마다 확률이 정해져 있을 때 부호어 길이의 평균은 엔트로피를 부호 알파벳의 크기의 로그로 나눈 값보다 작을 수 없다. 접두 부호이거나 일의 복호 가능한 글자 부호이면 그렇고, 등호는 글자마다 확률이 부호 알파벳의 크기를 길이만큼 거듭제곱한 수의 역수일 때에만 성립한다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, natural-logarithm, power-of-a-real-number, real-power, sum-over-a-finite-set, discrete-probability-space, expectation, string-of-symbols, prefix-codes-and-unique-decodability, kraft-mcmillan-inequality, kraft-converse, x-log-x-function, entropy-of-a-finite-distribution]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, 식 (4.2), (4.4), p.37; Theorem 4.4 의 1 과 식 (4.25), p.39; Exercise 4.5, p.40"
    checked: original
    note: "출처는 부호 알파벳이 {0, 1} 인 접두 부호에서 (3)의 부등식을 진술하고, 증명은 Exercise 4.5 로 남기며 함수 −log₂ 에 대한 옌센 부등식을 쓰라고 한다. 등호에 관해서는 p(a) = 2^{−k(a)} 꼴일 때 ℓ(C(a)) = I₂(a) 인 부호가 있고 'this is the only way to achieve' 라고 적으며 다른 책을 가리킨다. 이 항목의 증명은 옌센 부등식 대신 두 수를 비교하는 부등식을 글자마다 써서 더한다. 식 (4.2)의 평균은 단사인 부호에 대한 것이고, 이 항목은 아무 글자 부호에나 평균 부호어 길이를 정한다."
  - ref: afp-source-coding-theorem
    loc: "code_rate 의 정의와 그 합의 꼴, Source_Coding_Theorem.thy:69–86; 정리 rate_lower_bound, Source_Coding_Theorem.thy:518–597"
    checked: original
    note: "출처는 일의 복호 가능한 부호에서 (3)의 부등식을, 부호 알파벳의 크기를 밑으로 하는 로그로 진술한다. 증명은 평균 길이와 엔트로피의 차를 크래프트 합으로 나눈 분포에 대한 상대 엔트로피와 크래프트 합의 로그로 나타내는 길이다. 등호가 성립하는 경우는 진술하지 않는다."
  - ref: infotheo-rocq-formalization
    loc: "정리 v_scode_converse, information_theory/source_coding_vl_converse.v:866–871"
    checked: original
    note: "출처는 길이 n 인 열을 한꺼번에 부호화하는 일의 복호 가능한 이진 부호에서 평균 길이가 n 과 엔트로피(밑이 2 인 로그)의 곱 이상임을 진술한다. (3)을 길이 n 인 열의 집합에 쓴 꼴이다."
  - ref: afp-huffman-algorithm
    loc: "1절 Introduction 의 Binary Codes 소절, Huffman.thy:25–55"
    checked: original
    note: "출처는 글자 c 의 부호어 길이가 log₂(1/p_c) 이면 부호가 최적이라고 적는다. 예시 '한계에 닿는 분포: 1/2, 1/4, 1/8, 1/8'의 확률과 부호어는 출처의 예 C₁ 과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호 $c : A \to B^*$, 부호어, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이고, 크래프트 합 $\operatorname{Kr}(c)$는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 것이다. $\operatorname{PM}(A)$, $\operatorname{supp} p$, 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 기호열의 길이 $\operatorname{len}$은 [[string-of-symbols|기호열]]의 것이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이고, $\ln$은 [[natural-logarithm|자연로그]]이며, 정수 $k$에 대한 $d^k$는 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$A$, $B$는 공집합이 아닌 유한집합이고 $d = |B| \ge 2$이다. 따라서 $\ln d > 0$이다. $c : A \to B^*$는 글자 부호이고 $p \in \operatorname{PM}(A)$이다.

**평균 부호어 길이.**
$$
\operatorname{Len}_p(c) = \sum_{a \in A} p(a)\operatorname{len}(c(a))
$$
를 $p$에 대한 $c$의 **평균 부호어 길이**(average codeword length)라 한다.

다음이 성립한다.

1. (평균 부호어 길이의 성질)
   - (i) $\operatorname{Len}_p(c)$는 이산 확률공간 $(A, p)$ 위에서 $a$에서의 값이 $\operatorname{len}(c(a))$인 확률변수의 [[expectation|기댓값]]이고, $\operatorname{Len}_p(c) = \sum_{a \in \operatorname{supp} p} p(a)\operatorname{len}(c(a))$이다.
   - (ii) $k$, $L$이 실수이고 모든 $a \in \operatorname{supp} p$에서 $k \le \operatorname{len}(c(a)) \le L$이면 $k \le \operatorname{Len}_p(c) \le L$이다. 특히 $0 \le \operatorname{Len}_p(c)$이고, $|A| \ge 2$이고 $c$가 접두 부호이거나 $c$가 일의 복호 가능하면 $1 \le \operatorname{Len}_p(c)$이다.
2. (크래프트 합을 넣은 부등식) 아무 글자 부호 $c$에서나
   $$
   \begin{aligned}
   \operatorname{H}(p) \le{} &(\ln d)\operatorname{Len}_p(c) \\
   &+ \operatorname{Kr}(c) - 1
   \end{aligned}
   $$
   이다. 등호가 성립하는 것은 정확히 모든 $a \in A$에서 $p(a) = d^{-\operatorname{len}(c(a))}$일 때이다.
3. (아래 한계) $\operatorname{Kr}(c) \le 1$이면
   $$
   \frac{\operatorname{H}(p)}{\ln d} \le \operatorname{Len}_p(c)
   $$
   이다. 특히 $c$가 접두 부호이거나 일의 복호 가능한 글자 부호이면 그렇다. 등호가 성립하는 것은 정확히 모든 $a \in A$에서 $p(a) = d^{-\operatorname{len}(c(a))}$일 때이고, 이때 $\operatorname{Kr}(c) = 1$이고 $\operatorname{supp} p = A$이다.
4. (한계에 닿는 분포) $\operatorname{H}(p) = (\ln d)\operatorname{Len}_p(c)$인 접두 부호 $c : A \to B^*$가 있는 것은 정확히 모든 $a \in A$에서 $p(a) = d^{-k}$인 정수 $k \ge 0$이 있을 때이다.
:::

:::english
Symbol codes $c : A \to B^*$, codewords, prefix codes and unique decodability are as in the entry on prefix codes and unique decodability, the Kraft sum $\operatorname{Kr}(c)$ is as in the entry on the Kraft–McMillan inequality, and $\operatorname{PM}(A)$, $\operatorname{supp} p$ and $\operatorname{H}(p)$ are as in the entry on the entropy of a finite distribution. $A$ and $B$ are non-empty finite sets, $d = |B| \ge 2$, $c : A \to B^*$ is a symbol code and $p \in \operatorname{PM}(A)$.

The average codeword length of $c$ with respect to $p$ is $\operatorname{Len}_p(c) = \sum_{a \in A} p(a)\operatorname{len}(c(a))$.

1. (i) $\operatorname{Len}_p(c)$ is the expectation of the random variable on $(A, p)$ whose value at $a$ is $\operatorname{len}(c(a))$, and the sum may be restricted to $\operatorname{supp} p$. (ii) If $k \le \operatorname{len}(c(a)) \le L$ for all $a \in \operatorname{supp} p$, then $k \le \operatorname{Len}_p(c) \le L$. In particular $0 \le \operatorname{Len}_p(c)$, and $1 \le \operatorname{Len}_p(c)$ if either $|A| \ge 2$ and $c$ is a prefix code, or $c$ is uniquely decodable.
2. For every symbol code $c$, $\operatorname{H}(p) \le (\ln d)\operatorname{Len}_p(c) + \operatorname{Kr}(c) - 1$, with equality if and only if $p(a) = d^{-\operatorname{len}(c(a))}$ for all $a \in A$.
3. If $\operatorname{Kr}(c) \le 1$, in particular if $c$ is a prefix code or uniquely decodable, then $\operatorname{H}(p)/\ln d \le \operatorname{Len}_p(c)$. Equality holds if and only if $p(a) = d^{-\operatorname{len}(c(a))}$ for all $a \in A$, and then $\operatorname{Kr}(c) = 1$ and $\operatorname{supp} p = A$.
4. There is a prefix code $c : A \to B^*$ with $\operatorname{H}(p) = (\ln d)\operatorname{Len}_p(c)$ if and only if for every $a \in A$ there is an integer $k \ge 0$ with $p(a) = d^{-k}$.
:::

## 직관

글자를 하나씩 뽑아 부호어를 적어 나갈 때 글자마다 평균 몇 자리를 쓰는지가 평균 부호어 길이입니다. 자주 나오는 글자의 부호어를 줄이면 평균이 줄지만, 크래프트 부등식 때문에 모든 글자의 부호어를 한꺼번에 줄일 수는 없습니다.

길이가 $\ell$인 부호어는 전체 자리의 $d^{-\ell}$만큼을 차지합니다. 그러니 부호를 하나 정하는 것은 글자마다 자리를 $d^{-\operatorname{len}(c(a))}$만큼 나누어 주는 일이고, 나누어 준 것의 합이 $1$을 넘지 못합니다. 이 정리는 확률 $p(a)$와 꼭 같은 만큼을 나누어 주는 것이 가장 좋다고 말합니다. 그때 $a$의 부호어 길이는 $-\ln p(a)/\ln d$이고, 그 평균이 $\operatorname{H}(p)/\ln d$입니다. $d = 2$이면 이 값은 엔트로피를 $\ln 2$로 나눈 것, 곧 비트로 센 엔트로피입니다.

길이는 정수여야 하므로 이 이상적인 길이를 늘 쓸 수 있는 것은 아닙니다. (4)는 모든 글자에서 쓸 수 있는 분포가 어떤 것인지 말합니다. 확률이 $0$인 글자가 하나라도 있으면 한계에 닿지 못합니다. 그 글자의 부호어도 자리를 조금은 차지하기 때문입니다.

(2)에는 $c$에 대한 가정이 없습니다. (3)에서 접두 부호나 일의 복호 가능성은 $\operatorname{Kr}(c) \le 1$을 얻는 데에만 쓰입니다.

## 증명

:::idea
$x \ge 0$, $y > 0$일 때 $\operatorname{nlog}(x) \le -x \ln y + (y - x)$이다. $x$에 확률 $p(a)$를, $y$에 부호어가 차지하는 몫 $d^{-\operatorname{len}(c(a))}$를 넣고 모든 글자에서 더한다.
:::

:::hint
부등식에 $x = p(a)$, $y = d^{-\operatorname{len}(c(a))}$를 넣으면 $-x \ln y$는 무엇이 되는가?
:::

:::hint
$\sum_{a \in A}\bigl(d^{-\operatorname{len}(c(a))} - p(a)\bigr)$를 크래프트 합으로 나타내 보자. 그 부호는 언제 정해지는가?
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼 쓰고, $a \in A$에서 $\ell(a) = \operatorname{len}(c(a))$, $y(a) = d^{-\ell(a)}$로 줄여 쓴다. $\ell(a)$는 $0$ 이상인 정수이고 실수로 본다. $d \ge 2 > 1$이므로 자연로그의 (3)에 의해 $\ln d > 0$이다.

**(1)의 증명.** (i) 첫 문장은 기댓값의 (3)의 (iii)이다. $a \in A - \operatorname{supp} p$이면 $p(a) = 0$이므로 합의 (5)의 (iii)에 의해 둘째 등식이 성립한다. (ii) $a \in \operatorname{supp} p$이면 $p(a) > 0$이므로 $k\,p(a) \le p(a)\,\ell(a) \le L\,p(a)$이고, $a \in A - \operatorname{supp} p$이면 세 수가 모두 $0$이다. $A$ 위에서 더하면 합의 (4)와 $\sum_{a \in A} p(a) = 1$에 의해 $k \le \operatorname{Len}_p(c) \le L$이다. $\ell(a) \ge 0$이므로 $0 \le \operatorname{Len}_p(c)$이다. $|A| \ge 2$이고 $c$가 접두 부호이면 접두 부호와 일의 복호 가능성의 (2)의 (iii)에 의해, $c$가 일의 복호 가능하면 같은 항목의 (3)의 (i)에 의해 부호어가 모두 $\varepsilon$이 아니다. 따라서 모든 $a$에서 $\ell(a) \ge 1$이고 $1 \le \operatorname{Len}_p(c)$이다.

**(2)의 증명.** $a \in A$라 하자. $p(a) \ge 0$이고 $y(a) > 0$이며, 양수의 실수 거듭제곱의 (4)의 (i)에 의해 $\ln y(a) = -\ell(a) \ln d$이다. [[x-log-x-function|함수 −x ln x]]의 (6)에 $x = p(a)$, $y = y(a)$를 넣으면
$$
\begin{aligned}
\operatorname{nlog}(p(a)) \le{} &(\ln d)\,p(a)\,\ell(a) \\
&+ y(a) - p(a)
\end{aligned}
$$
이고, 등호는 정확히 $p(a) = y(a)$일 때 성립한다. 이 부등식의 오른쪽에서 왼쪽을 뺀 수를 $u(a)$라 하면 $u(a) \ge 0$이고, $u(a) = 0$인 것은 정확히 $p(a) = y(a)$일 때이다. 합의 (4)의 (i)과 $\sum_{a \in A} p(a) = 1$에 의해
$$
\begin{aligned}
\sum_{a \in A} u(a) ={} &(\ln d)\operatorname{Len}_p(c) \\
&+ \operatorname{Kr}(c) - 1 - \operatorname{H}(p)
\end{aligned}
$$
이다. 합의 (4)의 (ii)에 의해 왼쪽은 $0$ 이상이므로 부등식이 성립한다. 모든 $a$에서 $u(a) = 0$이면 왼쪽이 $0$이다. 거꾸로 왼쪽이 $0$이면, 합의 (1)의 (iii)과 (5)의 (iii)에 의해 모든 $b \in A$에서 $0 \le u(b) \le \sum_{a \in A} u(a) = 0$이다. 따라서 등호는 정확히 모든 $a$에서 $p(a) = y(a)$일 때 성립한다.

**(3)의 증명.** $c$가 접두 부호이면 크래프트–맥밀런 부등식의 (2)의 (ii)에 의해, 일의 복호 가능하면 (3)의 (ii)에 의해 $\operatorname{Kr}(c) \le 1$이다. $\operatorname{Kr}(c) \le 1$이라 하자. (2)에 의해
$$
\begin{aligned}
\operatorname{H}(p) &\le (\ln d)\operatorname{Len}_p(c) + \operatorname{Kr}(c) - 1 \\
&\le (\ln d)\operatorname{Len}_p(c)
\end{aligned}
$$
이고, $\ln d > 0$이므로 양변을 $\ln d$로 나누면 된다. 양 끝이 같으면 첫 부등호도 등호이므로 (2)에 의해 모든 $a$에서 $p(a) = y(a)$이다. 거꾸로 모든 $a$에서 $p(a) = y(a)$이면 $\operatorname{Kr}(c) = \sum_{a \in A} p(a) = 1$이고 (2)의 등호가 성립하므로 양 끝이 같다. 이때 $p(a) = y(a) > 0$이므로 $\operatorname{supp} p = A$이다.

**(4)의 증명.** 그런 접두 부호 $c$가 있으면 (3)에 의해 $p(a) = d^{-\ell(a)}$이다. 거꾸로 모든 $a$에서 $p(a) = d^{-k}$인 정수 $k \ge 0$이 있다고 하자. 양수의 실수 거듭제곱의 (6)의 (i)에 의해 그런 $k$는 $a$마다 하나뿐이므로 그것을 $m(a)$로 쓰면 함수 $m : A \to \mathbb{Z}$가 정해진다. $\sum_{a \in A} d^{-m(a)} = \sum_{a \in A} p(a) = 1$이므로 [[kraft-converse|크래프트 부등식의 역]]의 (2)에 의해 모든 $a$에서 $\operatorname{len}(c(a)) = m(a)$인 접두 부호 $c$가 있고, (3)에 의해 등호가 성립한다.
:::

## 예시와 반례

예시에서 $B = \{0, 1\}$일 때 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 씁니다.

:::example[한계에 닿는 분포: 1/2, 1/4, 1/8, 1/8]
부호어를 차례로 $0$, $10$, $110$, $111$로 하면 접두 부호이고 길이는 $1, 2, 3, 3$입니다. 확률이 모두 $2^{-\operatorname{len}(c(a))}$이므로 평균 부호어 길이는 비트로 센 엔트로피와 같습니다. 실제로
$$
\operatorname{Len}_p(c) = \tfrac{1}{2} + \tfrac{2}{4} + \tfrac{3}{8} + \tfrac{3}{8} = \tfrac{7}{4}
$$
입니다. 네 글자에 모두 두 자리를 쓰면 평균은 $2$입니다.
:::

:::example[부호 알파벳이 셋일 때의 균등 분포]
$|A| = 5$이고 $p$가 균등 분포, $d = 3$이라 합시다. $\frac{1}{5}$은 $3^{-k}$ 꼴이 아니므로 (4)에 의해 한계 $\ln 5/\ln 3$에 닿는 접두 부호는 없습니다. $B = \{0, 1, 2\}$에서 부호어를 $0$, $1$, $20$, $21$, $22$로 하면 크래프트 합이 $1$이고 평균 부호어 길이는 $\frac{1 + 1 + 2 + 2 + 2}{5} = \frac{8}{5}$입니다. $5^2 < 3^3$에서 $\ln 5/\ln 3 < \frac{3}{2}$이므로 실제로 한계보다 큽니다.
:::

:::counterexample[일의 복호 가능하지 않으면 한계 아래로 내려갈 수 있다: 부호어 0, 1, 00, 11]
$|A| = 4$이고 $p$가 균등 분포이면 $\operatorname{H}(p)/\ln 2 = 2$입니다. 부호어를 $0$, $1$, $00$, $11$로 하면 글자 부호는 단사이고 평균 부호어 길이는 $\frac{3}{2}$입니다. 크래프트 합이 $\frac{3}{2}$이어서 (3)의 가정이 깨집니다. $00$은 셋째 글자 하나로도, 첫째 글자 둘로도 읽힙니다. (2)의 부등식은 이때에도 성립합니다. 오른쪽은 $\frac{3}{2}\ln 2 + \frac{1}{2}$이고 왼쪽은 $2\ln 2$인데, $\ln 2 < 1$이기 때문입니다.
:::

:::counterexample[확률이 0 인 글자가 있으면 한계에 닿지 못한다: 1/2, 1/2, 0]
$B = \{0, 1\}$이라 합시다. 비트로 센 엔트로피는 $1$입니다. 첫 두 글자에 길이 $1$인 부호어를 주면 크래프트 합이 이미 $1$이어서 셋째 글자에 줄 자리가 없습니다. (4)에 의해 접두 부호의 평균 부호어 길이는 늘 $1$보다 큽니다.
:::

## 확인 질문

:::check[글자가 하나뿐이면 (3)은 무엇을 말하는가?]
$A = \{a\}$이면 $p(a) = 1$이고 $\operatorname{H}(p) = 0$이므로 (3)은 $0 \le \operatorname{len}(c(a))$입니다. 등호는 $d^{-\operatorname{len}(c(a))} = 1$일 때, 곧 부호어가 $\varepsilon$일 때 성립합니다. 이 글자 부호는 접두 부호이지만 일의 복호 가능하지 않습니다. 일의 복호 가능한 글자 부호만 보면 평균 부호어 길이가 $1$ 이상이어서 한계 $0$에 닿지 못합니다.
:::

:::check[$d = 1$을 뺀 까닭은 무엇인가?]
$d = 1$이면 $\ln d = 0$이어서 $\operatorname{H}(p)/\ln d$라는 수가 없습니다. 이때 $\operatorname{Kr}(c)$는 $|A|$이므로, $\operatorname{Kr}(c) \le 1$인 글자 부호는 글자가 하나일 때에만 있습니다.
:::

:::check[두 접두 부호의 크래프트 합이 모두 1 이면 평균 부호어 길이도 같은가?]
그렇지 않습니다. $B = \{0, 1\}$이고 확률이 $\frac{1}{2}, \frac{1}{4}, \frac{1}{4}$일 때 길이를 차례로 $1, 2, 2$로 한 접두 부호와 $2, 1, 2$로 한 접두 부호는 크래프트 합이 모두 $1$이지만 평균은 $\frac{3}{2}$과 $\frac{7}{4}$입니다. 평균에는 어느 글자에 짧은 부호어를 주었는지가 함께 들어갑니다.
:::
