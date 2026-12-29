---
title: q-파스칼 등식
title_en: q-Pascal identities
aliases: [q-이항계수의 점화식, q-파스칼 규칙, q-Pascal identities, recurrences for q-binomial coefficients]
kind: theorem
field: combinatorics
msc: ["05A30", "11P81"]
level: undergrad
summary: 파스칼 규칙의 q-판 두 가지를 상자에 드는 분할을 두 무리로 나누어 증명한다. 이 점화식과 첫 줄의 값이 q-이항계수를 정한다는 것, q 에 1 을 넣으면 이항계수가 된다는 것, n 이 5 이하일 때의 표를 얻는다.
requires: [mathematical-induction, number-of-elements-is-unique, integer-partition, binomial-coefficient, q-binomial-coefficient, sum-over-a-finite-set-in-an-abelian-group]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "4.4.3. Basic properties, Proposition 4.4.7 (c), p. 247, p. 253, Theorem 4.4.12, pp. 254–256; A.3.4. q-binomial coefficients, Exercise A.3.4.1 (b), p. 552"
    checked: original
    note: "출처 Theorem 4.4.12 의 (a), (b)가 이 항목의 (1)의 (i), (ii)이다(출처는 n − 1 에서 n 으로, 이 항목은 n 에서 n + 1 로 적는다). 출처는 (a)를 {1, …, n} 의 원소 k 개인 부분집합에 걸친 합(Proposition 4.4.7 (b))에서 n 이 드는지로 나누어 증명하고, (b)를 연습문제로 남긴다. 이 항목은 분할의 첫 항으로 나누어 (i)을 얻고 대칭으로 (ii)를 얻는다. 지수가 음수가 되는 경우를 출처도 같은 항이 0 이라는 말로 설명한다. (3)은 Proposition 4.4.7 (c)이고, 출처의 증명은 같은 부분집합의 합에 1 을 넣는 것이다. 예시 '한 칸씩 채우는 표'의 $n = 5$, $k = 2$ 인 다항식은 Example 4.4.8 (p. 247)에 있다."
  - ref: afp-partitions-and-q-series
    loc: "fun qbinomial, Combinatorial_Q_Analogues/Q_Analogues.thy:509; qbinomial_1_left, 같은 파일:519; qbinomial_rec1, 같은 파일:609; qbinomial_rec4, 같은 파일:646"
    checked: original
    note: "형식 증명은 (1)의 (ii)의 점화식을 q-이항계수의 정의로 삼는다. (2)가 이 항목의 정의와 그 정의를 잇는다. 519 행은 (3)이다. 646 행은 둘째 확인 질문 '두 점화식을 빼면 무엇이 나오는가?'의 등식을 몫의 꼴로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
q-이항계수 $\genfrac{[}{]}{0pt}{}{n}{k}$, 그 값 $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$, $\operatorname{Part}(a, b)$는 [[q-binomial-coefficient|q-이항계수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. $n$은 $0$ 이상인 정수이고 $k$는 정수이다.

**읽는 약속.** 거듭제곱 $q^j$에 q-이항계수를 곱한 식에서 $j < 0$이면, 곱해진 q-이항계수가 $0$일 때에만 그 식을 쓰고 $0$으로 읽는다. 아래 (1)에서 지수가 음수인 항은 모두 이 경우이다.

1. (두 점화식) $\mathbb{Z}[q]$에서 다음이 성립한다.
   - (i) $\genfrac{[}{]}{0pt}{}{n+1}{k} = \genfrac{[}{]}{0pt}{}{n}{k} + q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1}$
   - (ii) $\genfrac{[}{]}{0pt}{}{n+1}{k} = q^k \genfrac{[}{]}{0pt}{}{n}{k} + \genfrac{[}{]}{0pt}{}{n}{k-1}$
2. (점화식이 값을 정한다) $S$가 단위원을 갖는 가환환이고 $Q \in S$라 하자. $0$ 이상인 정수 $n$과 정수 $k$마다 $f(n, k) \in S$가 정해져 있고 다음 두 조건을 만족한다고 하자.
   - (가) $f(0, 0) = 1$이고, $k \ne 0$이면 $f(0, k) = 0$이다.
   - (나) 모든 $n \ge 0$에서, $k < 0$이면 $f(n + 1, k) = 0$이고 $k \ge 0$이면 $f(n + 1, k) = Q^k f(n, k) + f(n, k - 1)$이다.

   그러면 모든 $n$, $k$에서 $f(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$이다.
3. ($q = 1$) $S$가 단위원을 갖는 가환환이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{1} = C(n, k) \cdot 1$이다. 특히 $\mathbb{Z}$에서 $\genfrac{[}{]}{0pt}{}{n}{k}_{1} = C(n, k)$이고, 따라서 $\operatorname{Part}(k, n - k)$는 원소를 $C(n, k)$개 갖는다.
4. (작은 값) $n \le 5$이고 $2 \le k \le n - 2$인 q-이항계수는 다음과 같다.
   $$
   \begin{aligned}
   &\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4, \\
   &\genfrac{[}{]}{0pt}{}{5}{2} = \genfrac{[}{]}{0pt}{}{5}{3} \\
   &\quad = 1 + q + 2q^2 + 2q^3 + 2q^4 \\
   &\qquad + q^5 + q^6
   \end{aligned}
   $$
:::

:::english
The q-binomial coefficients $\genfrac{[}{]}{0pt}{}{n}{k}$, their values $\genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ and $\operatorname{Part}(a, b)$ are as in the entry on q-binomial coefficients, and the binomial coefficients $C(n, k)$ are as in the entry on binomial coefficients. $n$ is an integer with $n \ge 0$ and $k$ is an integer.

**Convention.** An expression consisting of a power $q^j$ times a q-binomial coefficient is used with $j < 0$ only when that q-binomial coefficient is $0$, and it is then read as $0$. All terms with negative exponents in (1) below are of this kind.

1. (Two recurrences) The following hold in $\mathbb{Z}[q]$.
   - (i) $\genfrac{[}{]}{0pt}{}{n+1}{k} = \genfrac{[}{]}{0pt}{}{n}{k} + q^{n+1-k} \genfrac{[}{]}{0pt}{}{n}{k-1}$
   - (ii) $\genfrac{[}{]}{0pt}{}{n+1}{k} = q^k \genfrac{[}{]}{0pt}{}{n}{k} + \genfrac{[}{]}{0pt}{}{n}{k-1}$
2. (The recurrence determines the values) Let $S$ be a commutative ring with identity and $Q \in S$. Suppose that $f(n, k) \in S$ is given for every integer $n \ge 0$ and every integer $k$, and that the following two conditions hold.
   - (a) $f(0, 0) = 1$, and $f(0, k) = 0$ if $k \ne 0$.
   - (b) For all $n \ge 0$ we have $f(n + 1, k) = 0$ if $k < 0$, and $f(n + 1, k) = Q^k f(n, k) + f(n, k - 1)$ if $k \ge 0$.

   Then $f(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$ for all $n$, $k$.
3. ($q = 1$) If $S$ is a commutative ring with identity, then $\genfrac{[}{]}{0pt}{}{n}{k}_{1} = C(n, k) \cdot 1$. In particular $\genfrac{[}{]}{0pt}{}{n}{k}_{1} = C(n, k)$ in $\mathbb{Z}$, and hence $\operatorname{Part}(k, n - k)$ has $C(n, k)$ elements.
4. (Small values) The q-binomial coefficients with $n \le 5$ and $2 \le k \le n - 2$ are as follows.
   $$
   \begin{aligned}
   &\genfrac{[}{]}{0pt}{}{4}{2} = 1 + q + 2q^2 + q^3 + q^4, \\
   &\genfrac{[}{]}{0pt}{}{5}{2} = \genfrac{[}{]}{0pt}{}{5}{3} \\
   &\quad = 1 + q + 2q^2 + 2q^3 + 2q^4 \\
   &\qquad + q^5 + q^6
   \end{aligned}
   $$
:::

## 직관

세로 $k$칸, 가로 $n + 1 - k$칸인 상자에 드는 영 그림을 봅니다. 첫 행이 상자의 끝까지 닿지 않으면 그 그림은 가로가 한 칸 좁은 상자에 듭니다. 첫 행이 끝까지 닿으면 첫 행의 칸 $n + 1 - k$개를 떼어 낼 수 있고, 남은 그림은 세로가 한 칸 낮은 상자에 듭니다. 떼어 낸 칸의 수가 지수로 나와 (i)이 됩니다.

(ii)는 행 대신 열을 보는 것과 같습니다. 첫 열이 바닥까지 닿으면 칸 $k$개를 떼고, 닿지 않으면 세로가 한 칸 낮은 상자에 듭니다. 두 점화식은 서로 다른 식이지만 $q$에 $1$을 넣으면 둘 다 파스칼 규칙이 됩니다. $q$가 있는 쪽에서는 대칭 등식을 거쳐야 하나에서 다른 하나로 갈 수 있으므로, 두 식을 견주어 새로운 등식을 얻는 일도 가능해집니다.

## 증명

:::idea
(i)은 상자에 드는 분할을 첫 항이 상자의 가로와 같은지에 따라 두 무리로 나눈 것이다. (ii)는 (i)에 대칭 등식을 두 번 쓴 것이다. (3)은 (2)를 이항계수의 파스칼 규칙에 쓴 것이다.
:::

:::hint
$\lambda_1 = n + 1 - k$인 분할에서 첫 항을 떼면 어떤 상자에 드는가?
:::

:::hint
(ii)를 얻으려면 $\genfrac{[}{]}{0pt}{}{n+1}{k} = \genfrac{[}{]}{0pt}{}{n+1}{n+1-k}$의 오른쪽에 (i)을 써 본다.
:::

:::proof
q-이항계수의 (1)–(3)을 쓴다.

**(1)의 증명.** (i) $k < 0$이면 세 q-이항계수가 모두 $0$이다. $k = 0$이면 $\genfrac{[}{]}{0pt}{}{n+1}{0} = \genfrac{[}{]}{0pt}{}{n}{0} = 1$이고 $\genfrac{[}{]}{0pt}{}{n}{-1} = 0$이다. $k > n + 1$이면 역시 세 q-이항계수가 모두 $0$이다($k - 1 > n$이다). 곧 지수 $n + 1 - k$가 음수인 때에는 곱해진 $\genfrac{[}{]}{0pt}{}{n}{k-1}$이 $0$이다.

$1 \le k \le n + 1$이라 하고 $b = n + 1 - k \ge 0$으로 둔다. $P = \operatorname{Part}(k, b)$를 $P_1 = \{\lambda \in P : \lambda_1 \le b - 1\}$과 $P_2 = \{\lambda \in P : \lambda_1 = b\}$로 나눈다. $P_1 = \operatorname{Part}(k, n - k)$이므로 $P_1$ 위의 $q^{|\lambda|}$의 합은 $\genfrac{[}{]}{0pt}{}{n}{k}$이다($k = n + 1$이면 둘 다 공집합이고 $0$이다). $\lambda \in P_2$에 대하여 모든 자연수 $i$에서 $\mu_i = \lambda_{i+1}$인 분할 $\mu$가 [[integer-partition|수의 분할과 합성열]]의 (2)에 의해 정확히 하나 있고, $\mu \in \operatorname{Part}(k - 1, b)$이며 $|\mu| = |\lambda| - b$이다. 거꾸로 $\mu \in \operatorname{Part}(k - 1, b)$이면 $\lambda_1 = b$, $\lambda_{i+1} = \mu_i$인 분할 $\lambda$가 $P_2$에 정확히 하나 있다. 따라서 이 대응은 $P_2$에서 $\operatorname{Part}(k - 1, b)$로의 전단사이고, $b = n - (k - 1)$이므로 $P_2$ 위의 합은 $q^b \genfrac{[}{]}{0pt}{}{n}{k-1}$이다. [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]의 (7)의 (i), (3), (6)의 (i)에 의해 (i)이 성립한다.

(ii) $k < 0$이면 세 q-이항계수가 모두 $0$이므로 등식이 성립하고, 지수가 음수인 항도 $0$이다. $k \ge 0$이라 하자. 대칭과 (i)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n+1}{k} = \genfrac{[}{]}{0pt}{}{n+1}{n+1-k} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{n+1-k} + q^{k} \genfrac{[}{]}{0pt}{}{n}{n-k} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{k-1} + q^k \genfrac{[}{]}{0pt}{}{n}{k}
\end{aligned}
$$
이다.

**(2)의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]으로 모든 정수 $k$에서 $f(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}_{Q}$임을 보인다. $n = 0$이면 q-이항계수의 (2)와 (가)에 의해 성립한다. $n$에서 성립한다고 하자. $k < 0$이면 양쪽이 $0$이다. $k \ge 0$이면 (1)의 (ii)를 q-이항계수의 (1)의 (ii)로 옮긴 등식 $\genfrac{[}{]}{0pt}{}{n+1}{k}_{Q} = Q^k \genfrac{[}{]}{0pt}{}{n}{k}_{Q} + \genfrac{[}{]}{0pt}{}{n}{k-1}_{Q}$과 (나)를 견주어 $n + 1$에서도 성립한다.

**(3)의 증명.** 먼저 $S = \mathbb{Z}$, $Q = 1$이라 하고 $f(n, k) = C(n, k)$로 둔다. 이항계수의 정의에 의해 (가)와 $f(n + 1, k) = f(n, k) + f(n, k - 1)$이 성립하고, $k < 0$이면 이항계수의 (2)에 의해 $f(n + 1, k) = 0$이다. $1^k = 1$이므로 (나)가 성립하고, (2)에 의해 $C(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}_{1}$이다. 정의에 의해 $\genfrac{[}{]}{0pt}{}{n}{k}_{1} = \sum_{\lambda} 1^{|\lambda|}$은 $\operatorname{Part}(k, n - k)$의 [[number-of-elements-is-unique|원소의 개수]]이다. 일반의 $S$에서는 같은 합이 $C(n, k) \cdot 1$이다(유한집합 위의 합의 (4)의 (iii)).

**(4)의 증명.** 첫 등식은 q-이항계수의 (5)이다. (1)의 (i)을 $n = 4$, $k = 2$에 쓰면 $\genfrac{[}{]}{0pt}{}{4}{1} = 1 + q + q^2 + q^3$이므로
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{5}{2} = \genfrac{[}{]}{0pt}{}{4}{2} + q^3 \genfrac{[}{]}{0pt}{}{4}{1} \\
&\quad = (1 + q + 2q^2 + q^3 + q^4) \\
&\qquad + (q^3 + q^4 + q^5 + q^6)
\end{aligned}
$$
이다. $\genfrac{[}{]}{0pt}{}{5}{3}$은 대칭으로 같다.
:::

## 예시와 반례

:::example[한 칸씩 채우는 표]
(1)의 (ii)로 표를 한 줄씩 채웁니다. $n = 3$의 줄은
$$
\begin{gathered}
\genfrac{[}{]}{0pt}{}{3}{0} = 1, \quad \genfrac{[}{]}{0pt}{}{3}{1} = 1 + q + q^2, \\
\genfrac{[}{]}{0pt}{}{3}{2} = 1 + q + q^2, \quad \genfrac{[}{]}{0pt}{}{3}{3} = 1
\end{gathered}
$$
이고, 다음 줄의 가운데 칸은
$$
\begin{aligned}
\genfrac{[}{]}{0pt}{}{4}{2} &= q^2 \genfrac{[}{]}{0pt}{}{3}{2} + \genfrac{[}{]}{0pt}{}{3}{1} \\
&= (q^2 + q^3 + q^4) \\
&\quad + (1 + q + q^2)
\end{aligned}
$$
입니다. 같은 칸을 (i)로 구해도 $\genfrac{[}{]}{0pt}{}{3}{2} + q^{2} \genfrac{[}{]}{0pt}{}{3}{1}$이어서 같은 다항식이 나옵니다. $q$에 $1$을 넣으면 파스칼 삼각형의 $3 + 3 = 6$입니다.
:::

:::counterexample[거듭제곱을 붙이지 않은 파스칼 규칙]
$\genfrac{[}{]}{0pt}{}{2}{1} = 1 + q$이지만 $\genfrac{[}{]}{0pt}{}{1}{1} + \genfrac{[}{]}{0pt}{}{1}{0} = 2$입니다. $q$의 거듭제곱을 빼면 등식이 깨집니다. 붙일 자리를 바꾸어도 안 됩니다. $n + 1 = 3$, $k = 1$에서 (ii)의 지수 $k$를 (i)의 자리에 옮긴 $\genfrac{[}{]}{0pt}{}{2}{1} + q \genfrac{[}{]}{0pt}{}{2}{0} = 1 + 2q$는 $\genfrac{[}{]}{0pt}{}{3}{1} = 1 + q + q^2$과 다릅니다.
:::

## 확인 질문

:::check[다섯 가운데 둘을 고르는 표의 칸이 맞는지 $q = 1$로 확인하면?]
$\genfrac{[}{]}{0pt}{}{5}{2}_{1} = 1 + 1 + 2 + 2 + 2 + 1 + 1 = 10 = C(5, 2)$입니다. $q = 1$에서 맞는다고 다항식이 맞는 것은 아니지만, 계수의 합이 틀리면 어딘가 잘못 계산한 것입니다. 계수가 앞뒤로 같은지도 함께 보면 실수를 더 잘 찾을 수 있습니다.
:::

:::check[두 점화식을 빼면 무엇이 나오는가?]
(i)에서 (ii)를 빼면 왼쪽은 $0$이고, $0 \le k \le n + 1$일 때
$$
(1 - q^k) \genfrac{[}{]}{0pt}{}{n}{k} = (1 - q^{n+1-k}) \genfrac{[}{]}{0pt}{}{n}{k-1}
$$
을 얻습니다. $q$에 $1$을 넣으면 $0 = 0$이 되어 버리므로, 이 등식은 $q$를 남겨 두었기 때문에 보이는 것입니다.
:::
