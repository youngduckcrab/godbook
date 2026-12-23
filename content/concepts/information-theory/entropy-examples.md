---
title: 엔트로피의 계산 예
title_en: Examples of Entropy
aliases: [반씩 줄어드는 분포의 엔트로피, 주사위의 엔트로피, 두 주사위의 합의 엔트로피, entropy of a dyadic distribution, entropy of a die, entropy of the sum of two dice]
kind: proposition
field: information-theory
msc: ["94A17"]
level: undergrad
summary: 확률이 1/2, 1/4, 1/8, … 로 반씩 줄어드는 분포의 엔트로피와, 균등 분포의 점을 묶어 얻는 분포의 엔트로피를 식으로 구한다. 그 식으로 주사위의 홀짝과 3 으로 나눈 나머지, 두 주사위의 눈의 합의 엔트로피를 계산한다.
requires: [set, function, image-and-preimage, cartesian-product, finite-set, number-of-elements-is-unique, mathematical-induction, division-theorem, real-number-arithmetic, power-of-a-real-number, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, entropy-of-a-finite-distribution, bounds-of-entropy, grouping-property-of-entropy]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "1절의 섀넌의 조건 4, 식 (1.36), 식 (1.39) (p.14)"
    checked: original
    note: "이 항목의 계산은 모두 출처의 식 (1.36), 곧 조각으로 나눈 분포의 엔트로피의 식에서 나온다. (3)에서 두 나머지의 엔트로피의 합이 눈의 엔트로피가 되는 것은 독립인 두 분포의 곱에 대한 (1.39)와 같은 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 원소의 개수는 실수로 본다.

1. (반씩 줄어드는 분포) $n$이 자연수라 하자. $\{1, \dots, n+1\}$에서 $1 \le k \le n$이면 $p(k) = 1/2^k$, $p(n+1) = 1/2^n$으로 정한 함수 $p$는 $\operatorname{PM}(\{1, \dots, n+1\})$의 원소이고
   $$
   \operatorname{H}(p) = \Bigl(2 - \frac{2}{2^n}\Bigr)\ln 2 < 2\ln 2
   $$
   이다.
2. (균등 분포를 묶은 것) $A$, $B$가 공집합이 아닌 유한집합이고 $\varphi : A \to B$가 함수라 하자. $b \in B$마다 $n_b$를 $\varphi^{-1}(\{b\})$의 원소의 개수라 하고, $J = \{b \in B : n_b > 0\}$이라 하자. $A$ 위의 균등 확률공간에서 정의된 함수로 본 $\varphi$의 엔트로피는
   $$
   \operatorname{H}(\varphi) = \ln |A| - \frac{1}{|A|}\sum_{b \in J} n_b \ln n_b
   $$
   이다. 특히 모든 $b \in J$에서 $n_b$가 같은 수 $k$이면 $\operatorname{H}(\varphi) = \ln |A| - \ln k$이다.
3. (주사위의 나머지) $\{1, 2, 3, 4, 5, 6\}$ 위의 균등 확률공간에서, $a$를 $2$로 나눈 [[division-theorem|나머지]]의 엔트로피는 $\ln 2$이고 $a$를 $3$으로 나눈 나머지의 엔트로피는 $\ln 3$이다. 둘을 더하면 $a$ 자신의 엔트로피 $\ln 6$이다.
4. (두 주사위의 합) $\{1, \dots, 6\} \times \{1, \dots, 6\}$ 위의 균등 확률공간에서 $s(i, j) = i + j$로 정한 함수 $s$의 엔트로피는
   $$
   \operatorname{H}(s) = \frac{23\ln 2 + 30\ln 3 - 5\ln 5}{18}
   $$
   이고 약 $2.2696$이다.
:::

:::english
$\operatorname{PM}(A)$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution, and the uniform probability space is as in the entry on the uniform distribution. Numbers of elements are regarded as real numbers.

1. (Halving distribution) Let $n$ be a natural number. The function $p$ on $\{1, \dots, n+1\}$ with $p(k) = 1/2^k$ for $1 \le k \le n$ and $p(n+1) = 1/2^n$ is an element of $\operatorname{PM}(\{1, \dots, n+1\})$, and
   $$
   \operatorname{H}(p) = \Bigl(2 - \frac{2}{2^n}\Bigr)\ln 2 < 2\ln 2.
   $$
2. (Grouping a uniform distribution) Let $A$, $B$ be nonempty finite sets and $\varphi : A \to B$ a function. For $b \in B$ let $n_b$ be the number of elements of $\varphi^{-1}(\{b\})$, and let $J = \{b \in B : n_b > 0\}$. Regarded as a function on the uniform probability space on $A$, $\varphi$ has entropy
   $$
   \operatorname{H}(\varphi) = \ln |A| - \frac{1}{|A|}\sum_{b \in J} n_b \ln n_b.
   $$
   In particular, if $n_b$ is the same number $k$ for all $b \in J$, then $\operatorname{H}(\varphi) = \ln |A| - \ln k$.
3. (Remainders of a die) On the uniform probability space on $\{1, 2, 3, 4, 5, 6\}$, the remainder of $a$ on division by $2$ has entropy $\ln 2$ and the remainder of $a$ on division by $3$ has entropy $\ln 3$. Their sum is $\ln 6$, the entropy of $a$ itself.
4. (Sum of two dice) On the uniform probability space on $\{1, \dots, 6\} \times \{1, \dots, 6\}$, the function $s(i, j) = i + j$ has entropy
   $$
   \operatorname{H}(s) = \frac{23\ln 2 + 30\ln 3 - 5\ln 5}{18},
   $$
   approximately $2.2696$.
:::

## 직관

(1)의 분포는 앞면이 나올 때까지 동전을 던지되 $n$번에서 멈출 때, 몇 번째에 앞면이 나왔는지(끝까지 나오지 않으면 $n + 1$)의 분포입니다. 던지는 한 번마다 $\ln 2$만큼의 엔트로피가 있지만, 뒤쪽의 던지기는 앞이 모두 뒷면일 때만 합니다. 그래서 $\ln 2$에 $1$, $1/2$, $1/4$, …을 곱해 더하게 되고, $n$이 아무리 커도 $2\ln 2$를 넘지 않습니다.

(2)는 똑같이 그럴듯한 $|A|$개를 묶었을 때 남는 엔트로피입니다. 전체의 $\ln |A|$에서 조각 안에서 구별하지 않게 된 몫을 뺍니다. 원소가 하나뿐인 조각에서는 $\ln 1 = 0$이므로 빠지는 것이 없습니다.

## 증명

:::idea
모두 [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 묶음 등식으로 얻는다. (1)은 마지막 두 점을 묶으면 $n$이 하나 작은 분포가 된다. (2)는 조각 안의 분포가 다시 균등 분포이다.
:::

:::hint
$(1/2, 1/4, 1/8, 1/8)$의 마지막 두 점을 묶으면 어떤 분포가 되나요?
:::

:::hint
균등 분포를 묶으면 원소가 $n_b$개인 조각 안의 분포의 엔트로피는 얼마인가요?
:::

:::proof
[[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 번호를 "묶음의 (2)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (3)"처럼, [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (2)"처럼 쓴다. 범위의 (2)에 의해 원소가 $k$개인 집합 위의 균등 분포의 엔트로피는 $\ln k$이다.

**(1)의 증명.** 진술의 $p$를 $p^{(n)}$으로 쓰고 $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $n = 1$이면 $p^{(1)}(1) = p^{(1)}(2) = 1/2$이므로 이것은 균등 분포이고 엔트로피는 $\ln 2 = (2 - \frac{2}{2})\ln 2$이다.

$n$에서 성립한다고 하자. $p^{(n+1)}$의 값은 양수이고, $k \le n$이면 $p^{(n+1)}(k) = p^{(n)}(k)$이며
$$
\begin{aligned}
&p^{(n+1)}(n+1) + p^{(n+1)}(n+2) \\
&\quad = \frac{1}{2^{n+1}} + \frac{1}{2^{n+1}} = \frac{1}{2^n} \\
&\quad = p^{(n)}(n+1)
\end{aligned}
$$
이다. 따라서 $p^{(n+1)}$의 값의 합은 $p^{(n)}$의 값의 합과 같은 $1$이고, $p^{(n+1)} \in \operatorname{PM}(\{1, \dots, n+2\})$이다. $\varphi : \{1, \dots, n+2\} \to \{1, \dots, n+1\}$을 $k \le n + 1$이면 $\varphi(k) = k$, $\varphi(n+2) = n+1$로 정하자. $p = p^{(n+1)}$에 묶음의 (2)를 쓰면 조각의 분포는 $p^{(n)}$이다. $k \le n$의 조각은 한 점이어서 그 안의 분포의 엔트로피가 $0$이고, $n + 1$의 조각은 확률이 $1/2^n$이고 그 안의 분포가 두 점 위의 균등 분포이다. 그러므로
$$
\begin{aligned}
\operatorname{H}(p^{(n+1)}) &= \operatorname{H}(p^{(n)}) + \frac{1}{2^n}\ln 2 \\
&= \Bigl(2 - \frac{2}{2^n} + \frac{1}{2^n}\Bigr)\ln 2 \\
&= \Bigl(2 - \frac{2}{2^{n+1}}\Bigr)\ln 2
\end{aligned}
$$
이다. $\ln 2 > 0$이고 $2/2^n > 0$이므로 마지막 부등식이 성립한다.

**(2)의 증명.** $p$를 $A$ 위의 균등 분포라 하고 묶음의 (1), (2)를 쓰자. $q(b) = n_b/|A|$이므로 $\operatorname{supp} q = J$이다. $b \in J$이면 조각 $\varphi^{-1}(\{b\})$ 위에서 $p_b$의 값은 모두 $\frac{1}{|A|} \cdot \frac{|A|}{n_b} = \frac{1}{n_b}$이므로 $\operatorname{H}(p_b) = \ln n_b$이다. $\operatorname{H}(p) = \ln |A|$이므로
$$
\operatorname{H}(q) = \ln |A| - \sum_{b \in J} \frac{n_b}{|A|}\ln n_b
$$
이다. 균등 확률공간 $(A, p)$의 확률을 $P$라 하면 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 모든 $b \in B$에서 $P(\varphi = b) = \sum_{a \in \varphi^{-1}(\{b\})} p(a) = q(b)$이므로 $\varphi$는 $(B, q)$를 따르고, 엔트로피의 (3)의 (i)에 의해 $\operatorname{H}(\varphi) = \operatorname{H}(q)$이다. 모든 $b \in J$에서 $n_b = k$이면 $\sum_{b \in J} q(b) = 1$이므로 빼는 수는 $\ln k$이다.

**(3)의 증명.** $2$로 나눈 나머지가 $0$, $1$인 것은 차례로 $\{2, 4, 6\}$, $\{1, 3, 5\}$이므로 (2)와 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 엔트로피는 $\ln 6 - \ln 3 = \ln 2$이다. $3$으로 나눈 나머지가 $0$, $1$, $2$인 것은 차례로 $\{3, 6\}$, $\{1, 4\}$, $\{2, 5\}$이므로 엔트로피는 $\ln 6 - \ln 2 = \ln 3$이다. 로그의 성질의 (1)에 의해 $\ln 2 + \ln 3 = \ln 6$이다.

**(4)의 증명.** $i + j = b$인 순서쌍의 개수 $n_b$는 $b = 2, 3, \dots, 12$에서 차례로
$$
1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1
$$
이다. 로그의 성질의 (1)과 (3)에 의해 $\ln 4 = 2\ln 2$, $\ln 6 = \ln 2 + \ln 3$이므로
$$
\begin{aligned}
&\sum_{b=2}^{12} n_b \ln n_b \\
&\quad = 2(2\ln 2 + 3\ln 3) \\
&\qquad + 2(4\ln 4 + 5\ln 5) + 6\ln 6 \\
&\quad = 26\ln 2 + 12\ln 3 + 10\ln 5
\end{aligned}
$$
이다. $\ln 36 = 2\ln 2 + 2\ln 3$이므로 (2)에 의해
$$
\begin{aligned}
&36\operatorname{H}(s) \\
&\quad = 72\ln 2 + 72\ln 3 \\
&\qquad - (26\ln 2 + 12\ln 3 + 10\ln 5) \\
&\quad = 46\ln 2 + 60\ln 3 - 10\ln 5
\end{aligned}
$$
이다. 양쪽을 $36$으로 나눈다.
:::

## 예시와 반례

:::example[값이 넷인 반씩 줄어드는 분포]
$n = 3$이면 (1)의 분포는 $(1/2, 1/4, 1/8, 1/8)$이고 엔트로피는 $\frac{7}{4}\ln 2 \approx 1.2130$입니다. 정의로 직접 계산하면
$$
\tfrac{1}{2}\ln 2 + \tfrac{1}{4}\ln 4 + 2 \cdot \tfrac{1}{8}\ln 8
$$
이고, $\ln 2$의 계수가 $\frac{1}{2} + \frac{1}{2} + \frac{3}{4} = \frac{7}{4}$이어서 같은 값입니다. 점이 넷인 집합 위의 가장 큰 엔트로피 $\ln 4 = 2\ln 2$보다 작습니다.
:::

:::example[동전을 세 번 던져 앞면의 수만 보기]
공평한 동전을 세 번 던진 결과 $8$개는 똑같이 그럴듯합니다. 앞면의 수가 $0$, $1$, $2$, $3$인 결과는 $1$, $3$, $3$, $1$개이므로 (2)에 의해 앞면의 수의 엔트로피는
$$
\begin{aligned}
&\ln 8 - \tfrac{1}{8}(3\ln 3 + 3\ln 3) \\
&\quad = 3\ln 2 - \tfrac{3}{4}\ln 3
\end{aligned}
$$
이고 약 $1.2555$입니다. 세 번의 결과를 모두 적을 때의 $3\ln 2 \approx 2.0794$보다 작습니다.
:::

:::counterexample[홀짝과 3 이하인지를 함께 보는 경우]
주사위의 눈 $a$가 홀수인지와 $a \le 3$인지는 엔트로피가 각각 $\ln 2$입니다. 그러나 둘을 짝지은 것의 엔트로피는 $2\ln 2$가 아닙니다. 네 짝에 드는 눈은 $\{1, 3\}$, $\{5\}$, $\{2\}$, $\{4, 6\}$이므로 (2)에 의해 그 엔트로피는
$$
\begin{aligned}
&\ln 6 - \tfrac{1}{6}(2\ln 2 + 2\ln 2) \\
&\quad = \ln 6 - \tfrac{2}{3}\ln 2
\end{aligned}
$$
이고 약 $1.3297$입니다. $2\ln 2 \approx 1.3863$보다 작습니다. (3)에서처럼 두 엔트로피를 더해 짝의 엔트로피를 얻는 것은 늘 되는 일이 아닙니다.
:::

## 확인 질문

:::check[(1)에서 $n$을 키우면 엔트로피가 $2\ln 2$보다 큰 분포를 얻는가?]
얻지 못합니다. $n$이 커지면 $2/2^n$이 작아지므로 엔트로피는 늘지만, 모든 $n$에서 $2\ln 2$보다 작습니다. 점의 개수 $n + 1$은 얼마든지 커지는데도 그렇습니다.
:::

:::check[두 주사위의 눈의 차 $|i - j|$의 엔트로피는 얼마인가?]
차가 $0, 1, 2, 3, 4, 5$인 순서쌍은 차례로 $6, 10, 8, 6, 4, 2$개입니다. (2)에 의해 엔트로피는
$$
\begin{aligned}
\ln 36 - \tfrac{1}{36}\bigl(&12\ln 6 + 10\ln 10 \\
&+ 8\ln 8 + 4\ln 4 + 2\ln 2\bigr)
\end{aligned}
$$
이고, 정리하면 $\frac{1}{18}(8\ln 2 + 30\ln 3 - 5\ln 5)$로 약 $1.6920$입니다. 눈의 합의 엔트로피보다 작습니다.
:::
