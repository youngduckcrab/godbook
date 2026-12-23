---
title: 두 행 분할, 훅 모양 분할과 카탈란 수
title_en: Two-Row Shapes, Hook Shapes and Catalan Numbers
aliases: [카탈란 수, 두 행 분할의 표준 타블로의 개수, 훅 모양 분할의 표준 타블로의 개수, 훅 길이 공식의 예, Catalan number, standard Young tableaux of two-row shape, standard Young tableaux of hook shape]
kind: theorem
field: combinatorics
msc: ["05E10", "05A15", "05A10"]
level: undergrad
summary: 모양이 훅이거나 두 행인 표준 타블로의 개수를 이항계수로 적는다. 길이가 같은 두 행이면 카탈란 수가 되고, 칸이 여섯 개인 모양 열한 개의 개수를 모두 구한다.
requires: [integer-partition, young-diagram, standard-young-tableau, hook-lengths-in-a-row, determinantal-count-of-standard-tableaux, hook-length-formula, factorial, factorial-from-zero, binomial-coefficient, number-of-subsets-of-given-size, real-number-arithmetic]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Exercises 5.2.2, 5.2.3 (p.271); 5.12.3. A stronger quasi-idempotence, Example 5.12.12 (p.419); 5.12.5. A combinatorial consequence, Corollary 5.12.18, Example 5.12.19 (p.426)"
    checked: original
    note: "(3)은 Exercise 5.2.3 (a)이고 출처도 이 수를 'the m-th Catalan number' 라 한다. (2)는 (c)가 구하라고 하는 수이다. 훅 모양 분할에서 훅 길이 공식을 손으로 증명하라는 것이 Exercise 5.2.2 이다. 예시 '괄호 세 쌍을 바르게 짝짓는 방법'은 (b)가 묻는 전단사와 겹친다. (b)는 (0, 0) 에서 (m, m) 까지의 'Catalan lattice paths' 와의 전단사를 만들라는 문제이고, 격자경로의 두 가지 걸음을 두 괄호로 읽으면 그 예시가 된다. Example 5.12.12 는 n 이 5 이하인 모든 분할의 개수를 표로 적으며, (4)는 n = 6 에서 같은 표를 만든 것이다. (4)의 제곱의 합은 Corollary 5.12.18 의 등식이고, Example 5.12.19 가 n = 4 에서 같은 확인을 한다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Exercise 7.10 (p.10)"
    checked: original
    note: "(1)은 이 연습문제의 개수이다. 출처는 훅을 (a + 1, 1ᵇ) 꼴로 적고, 개수가 a + b 개에서 a 개를 고르는 이항계수임을 보이게 한다. 이 항목은 훅 길이 공식으로 구한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.2절 연습문제 7 (p.16); 3.5 Catalan Numbers (pp.66–68), Exercises 3.5 의 1 (p.69)"
    checked: original
    note: "출처는 카탈란 수를 꼭짓점이 n개인 뿌리 있는 이진 나무의 개수로 정의하고 생성함수로 (3)의 식을 얻는다. 1.2절 연습문제 7 은 바르게 짝지은 괄호의 열의 개수가 C(2n, n) − C(2n, n + 1) 임을 보이게 하면서 그 수를 카탈란 수라 부르고, p.68 이 이 문제를 다시 가리킨다. C(2n, n + 1) = C(2n, n − 1) 이므로 (3)의 둘째 식이다. 예시 '괄호 세 쌍을 바르게 짝짓는 방법'이 세는 것과 같은 것이다. (3)의 두 식이 같다는 것은 Exercises 3.5 의 1 이다. 이 항목은 (3)의 식의 값을 카탈란 수라 부르고 이진 나무는 다루지 않는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "The Ubiquitous Nature of Binomial Coefficients, 대각선을 넘지 않는 격자경로의 예, source/s_strings_bin-coeff.ptx:111–173"
    checked: original
    note: "출처는 (0, 0) 에서 (n, n) 까지 가며 대각선 위로 올라가지 않는 격자경로의 개수를 카탈란 수라 하고, 나쁜 경로를 처음 대각선을 넘은 곳에서 뒤집어 (3)의 둘째 식과 첫째 식을 차례로 얻는다. 격자경로를 두 글자의 열로 적고 앞에서부터 센 개수를 견주는 것은 예시 '괄호 세 쌍을 바르게 짝짓는 방법'과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$f^\lambda$는 모양이 $\lambda$인 [[standard-young-tableau|표준 타블로의 개수]]이고, 분할의 표기 $(n - k, 1^k)$는 [[integer-partition|수의 분할과 합성열]]의 것, 훅 모양 분할은 [[hook-lengths-in-a-row|한 행의 훅 길이]]의 것이다. $C(n, k)$는 [[binomial-coefficient|이항계수]]이고 $k < 0$이거나 $k > n$이면 $0$이다. 다음이 성립한다.

1. (훅 모양 분할) $n \ge 1$이고 $0 \le k \le n - 1$이면
   $$
   f^{(n - k,\, 1^k)} = C(n - 1, k)
   $$
   이다.
2. (행이 둘 이하인 분할) $a \ge b \ge 0$이고 $n = a + b \ge 1$인 정수 $a$, $b$에 대하여
   $$
   \begin{aligned}
   f^{(a, b)} &= \frac{a - b + 1}{a + 1}\, C(n, b) \\
   &= C(n, b) - C(n, b - 1)
   \end{aligned}
   $$
   이다. $b = 0$이면 $(a, b)$는 $(a)$로 읽는다.
3. (카탈란 수) $m$이 $0$ 이상인 정수이면
   $$
   \begin{aligned}
   &f^{(m, m)} \\
   &= \frac{1}{m + 1}\, C(2m, m) \\
   &= C(2m, m) - C(2m, m - 1)
   \end{aligned}
   $$
   이다. $m = 0$이면 $(m, m)$은 $\emptyset$으로 읽는다. 이 자연수를 $m$번째 **카탈란 수**(Catalan number)라 한다. $m = 0, 1, 2, 3, 4, 5$에서 차례로 $1, 1, 2, 5, 14, 42$이다.
4. ($n = 6$의 표) $6$의 분할 $11$개에서 값은 다음과 같다.
   $$
   \begin{array}{c|ccc}
   \lambda & (6) & (5, 1) & (4, 2) \\ \hline
   f^\lambda & 1 & 5 & 9
   \end{array}
   $$
   $$
   \begin{array}{c|ccc}
   \lambda & (4, 1^2) & (3^2) & (3, 2, 1) \\ \hline
   f^\lambda & 10 & 5 & 16
   \end{array}
   $$
   $$
   \begin{array}{c|ccc}
   \lambda & (2^3) & (3, 1^3) & (2^2, 1^2) \\ \hline
   f^\lambda & 5 & 10 & 9
   \end{array}
   $$
   $$
   \begin{array}{c|cc}
   \lambda & (2, 1^4) & (1^6) \\ \hline
   f^\lambda & 5 & 1
   \end{array}
   $$
   이 $11$개의 수의 제곱을 모두 더하면 $720 = 6!$이다.
:::

:::english
$f^\lambda$ is the number of standard tableaux of shape $\lambda$, the notation $(n - k, 1^k)$ for partitions is that of partitions of integers, and hook partitions are those of hook lengths in a row. $C(n, k)$ is the binomial coefficient, which is $0$ if $k < 0$ or $k > n$. The following hold.

1. (Hook partitions) If $n \ge 1$ and $0 \le k \le n - 1$, then
   $$
   f^{(n - k,\, 1^k)} = C(n - 1, k).
   $$
2. (Partitions with at most two rows) For integers $a$, $b$ with $a \ge b \ge 0$ and $n = a + b \ge 1$,
   $$
   \begin{aligned}
   f^{(a, b)} &= \frac{a - b + 1}{a + 1}\, C(n, b) \\
   &= C(n, b) - C(n, b - 1).
   \end{aligned}
   $$
   If $b = 0$, read $(a, b)$ as $(a)$.
3. (Catalan numbers) If $m$ is a non-negative integer, then
   $$
   \begin{aligned}
   &f^{(m, m)} \\
   &= \frac{1}{m + 1}\, C(2m, m) \\
   &= C(2m, m) - C(2m, m - 1).
   \end{aligned}
   $$
   If $m = 0$, read $(m, m)$ as $\emptyset$. This natural number is called the $m$-th **Catalan number**. For $m = 0, 1, 2, 3, 4, 5$ it is $1, 1, 2, 5, 14, 42$ respectively.
4. (The table for $n = 6$) For the $11$ partitions of $6$ the values are as follows.
   $$
   \begin{array}{c|ccc}
   \lambda & (6) & (5, 1) & (4, 2) \\ \hline
   f^\lambda & 1 & 5 & 9
   \end{array}
   $$
   $$
   \begin{array}{c|ccc}
   \lambda & (4, 1^2) & (3^2) & (3, 2, 1) \\ \hline
   f^\lambda & 10 & 5 & 16
   \end{array}
   $$
   $$
   \begin{array}{c|ccc}
   \lambda & (2^3) & (3, 1^3) & (2^2, 1^2) \\ \hline
   f^\lambda & 5 & 10 & 9
   \end{array}
   $$
   $$
   \begin{array}{c|cc}
   \lambda & (2, 1^4) & (1^6) \\ \hline
   f^\lambda & 5 & 1
   \end{array}
   $$
   The sum of the squares of these $11$ numbers is $720 = 6!$.
:::

## 직관

훅 모양에서는 모든 칸이 첫 행이나 첫 열에 있습니다. 모서리에는 $1$이 들어가고, 나머지 $n - 1$개의 글자 가운데 첫 열로 내려갈 $k$개를 고르면 모든 것이 정해집니다. 고른 글자를 작은 것부터 적는 방법이 하나뿐이기 때문입니다. 그래서 이항계수 하나로 끝납니다.

두 행일 때에도 둘째 행에 들어갈 $b$개를 고르면 타블로가 정해집니다. 고르는 방법은 $C(n, b)$가지인데, 이번에는 아무렇게나 고르면 안 됩니다. 둘째 행의 글자가 바로 위의 글자보다 작아지는 일이 생기기 때문입니다. (2)의 둘째 식은 이렇게 잘못 고른 것이 정확히 $C(n, b - 1)$가지라는 말입니다.

첫째 식으로 보면 바르게 고른 것의 비율은 $\frac{a - b + 1}{a + 1}$입니다. $b$를 그대로 두고 $a$를 크게 하면 이 비율은 $1$에 가까워지고, $a = b$이면 $\frac{1}{a + 1}$까지 내려갑니다.

## 증명

:::idea
훅 모양에서는 훅 길이를 바로 읽을 수 있으므로 훅 길이 공식을 쓰고, 행이 둘 이하이면 $m = 2$로 곱 공식을 쓴다. 나머지는 이항계수를 계승으로 적는 계산이다.
:::

:::hint
$(n - k, 1^k)$에서 모서리가 아닌 첫 행의 칸들의 훅 길이는 무엇인가?
:::

:::proof
**이항계수와 계승.** $N$이 $0$ 이상인 정수이고 $0 \le k \le N$이면
$$
k!\,(N - k)!\,C(N, k) = N!
$$
이다. 계승은 [[factorial-from-zero|0부터의 계승]]의 것이다. $1 \le k \le N - 1$이면 이항계수의 (6)이고, $k = 0$이거나 $k = N$이면 $0! = 1$이고 $C(N, k) = 1$이므로(이항계수의 (2)) 성립한다.

**(1)의 증명.** $\lambda = (n - k, 1^k)$라 하자. 한 행의 훅 길이의 (2)의 (iv)에 의해 $\operatorname{h}_\lambda(1, 1) = n$이다. $2 \le j \le n - k$이면 $(1, j)$의 아래쪽에는 칸이 없으므로 훅 길이는 $n - k - j + 1$이고, 이 수들은 $n - k - 1, \dots, 1$이다. $2 \le i \le k + 1$이면 $(i, 1)$의 오른쪽에는 칸이 없으므로 훅 길이는 $k + 1 - i + 1$이고, 이 수들은 $k, \dots, 1$이다. 훅 길이의 곱은 $n \cdot (n - k - 1)! \cdot k!$이고, [[hook-length-formula|훅 길이 공식]]의 (1)에 의해
$$
\begin{aligned}
f^\lambda &= \frac{n!}{n\,(n - k - 1)!\,k!} \\
&= \frac{(n - 1)!}{k!\,(n - 1 - k)!} \\
&= C(n - 1, k)
\end{aligned}
$$
이다.

**(2)의 증명.** 이 분할의 길이는 $2$ 이하이므로 [[determinantal-count-of-standard-tableaux|표준 타블로의 개수의 곱 공식]]의 (1)을 $m = 2$로 쓸 수 있다. $l_1 = a + 1$, $l_2 = b$이므로
$$
\begin{aligned}
f^{(a, b)} &= \frac{n!\,(a + 1 - b)}{(a + 1)!\,b!} \\
&= \frac{a - b + 1}{a + 1} \cdot \frac{n!}{a!\,b!}
\end{aligned}
$$
이고, $n - b = a$이므로 마지막 분수는 $C(n, b)$이다. $b \ge 1$이면
$$
\begin{aligned}
C(n, b - 1) &= \frac{n!}{(b - 1)!\,(a + 1)!} \\
&= \frac{b}{a + 1}\, C(n, b)
\end{aligned}
$$
이고, $b = 0$이면 두 쪽이 모두 $0$이므로 $C(n, b - 1) = \frac{b}{a + 1} C(n, b)$는 늘 성립한다. $1 - \frac{b}{a + 1} = \frac{a - b + 1}{a + 1}$이므로 둘째 등식이 나온다.

**(3)의 증명.** $m \ge 1$이면 (2)에서 $a = b = m$으로 둔 것이다. $m = 0$이면 $f^\emptyset = 1$이고(표준 타블로의 개수의 (2)) 오른쪽의 두 식은 $C(0, 0) = 1$과 $1 - 0$이다. 표준 타블로의 개수의 (3)에 의해 이 수는 자연수이다. 값은 $\frac{2}{2}$, $\frac{6}{3}$, $\frac{20}{4}$, $\frac{70}{5}$, $\frac{252}{6}$에서 나온다.

**(4)의 증명.** (1)에서 $n = 6$이고 $k = 0, 1, 2, 3, 4, 5$이면 $(6)$, $(5, 1)$, $(4, 1^2)$, $(3, 1^3)$, $(2, 1^4)$, $(1^6)$의 값이 $1, 5, 10, 10, 5, 1$이다. (2)에 의해 $f^{(4, 2)} = 15 - 6 = 9$이고 $f^{(3, 3)} = 20 - 15 = 5$이다. $(2^2, 1^2) = (4, 2)'$이고 $(2^3) = (3^2)'$이므로 표준 타블로의 개수의 (4)에 의해 값은 $9$와 $5$이다. $(3, 2, 1)$의 훅 길이는 $1$행이 $5, 3, 1$, $2$행이 $3, 1$, $3$행이 $1$이므로 곱이 $45$이고 $f^{(3, 2, 1)} = \frac{720}{45} = 16$이다. 분할이 $11$개라는 것은 수의 분할과 합성열의 (6)이다. 제곱의 합은
$$
\begin{aligned}
&2(1 + 25 + 81 + 100 + 25) + 256 \\
&\quad = 464 + 256 = 720
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[괄호 세 쌍을 바르게 짝짓는 방법]
모양이 $(3, 3)$인 표준 타블로 $t$에서 첫 행의 글자가 가리키는 자리에 여는 괄호를, 둘째 행의 글자가 가리키는 자리에 닫는 괄호를 적습니다. $t(1, k) < t(2, k)$이므로 $k$번째로 닫기 전에 이미 $k$번 열었고, 따라서 괄호가 바르게 짝지어집니다. 거꾸로 바르게 짝지은 괄호의 줄에서 두 행을 읽으면 표준 타블로가 됩니다. $f^{(3, 3)} = 5$이므로 방법은 다섯 가지이고, 적어 보면 다음과 같습니다.
$$
\begin{gathered}
((())), \quad (()()), \quad (())(), \\
()(()), \quad ()()()
\end{gathered}
$$
:::

:::example[(4, 3) 과 (4, 4) 는 개수가 같다]
(2)에 의해 $f^{(4, 3)} = C(7, 3) - C(7, 2) = 35 - 21 = 14$이고, (3)에 의해 $f^{(4, 4)} = 14$입니다. $(4, 4)$에서 떼어 낼 수 있는 칸은 $(2, 4)$ 하나뿐이라 가장 큰 글자 $8$의 자리가 정해져 있고, 그것을 떼면 $(4, 3)$이 되기 때문입니다.
:::

:::counterexample[a < b 이면 (2)의 식은 개수가 아니다]
$a = 1$, $b = 2$이면 $C(3, 2) - C(3, 1) = 0$이고, $a = 0$, $b = 2$이면 $C(2, 2) - C(2, 1) = -1$입니다. $a < b$이면 $(a, b)$는 분할이 아니므로 모양이 $(a, b)$인 표준 타블로라는 말에 뜻이 없습니다.
:::

:::counterexample[이항계수를 m + 1 로 나눈다고 늘 정수가 되지는 않는다]
$\frac{1}{m + 1} C(2m, m)$은 (3)에 의해 늘 정수이지만, $C(5, 2) = 10$은 $2 + 1 = 3$으로 나누어떨어지지 않습니다. $C(2m, m)$에서 늘 나누어떨어지는 까닭은 (3)의 둘째 식에서 알 수 있습니다. 몫이 두 이항계수의 차이기 때문입니다.
:::

## 확인 질문

:::check[n ≥ 4 일 때 모양이 (n − 2, 2) 인 표준 타블로는 몇 개인가요?]
(2)에 의해 $C(n, 2) - C(n, 1) = \frac{n(n-1)}{2} - n = \frac{n(n-3)}{2}$개입니다. $n = 4, 5, 6$에서 $2, 5, 9$입니다.
:::

:::check[칸이 여섯 개이고 행이 둘 이하인 표준 타블로는 모두 몇 개인가요?]
$f^{(6)} + f^{(5, 1)} + f^{(4, 2)} + f^{(3, 3)} = 1 + 5 + 9 + 5 = 20$개입니다. (2)의 둘째 식을 $b = 0, 1, 2, 3$에서 더하면 이웃한 항이 지워지고 $C(6, 3) - C(6, -1) = 20$이 남습니다.
:::

:::check[칸이 n 개인 훅 모양의 표준 타블로는 모양을 모두 합하면 몇 개인가요?]
$n \ge 1$일 때 $2^{n-1}$개입니다. (1)에 의해 $k = 0, \dots, n - 1$에서 $C(n - 1, k)$를 더한 것이고, 이것은 원소가 $n - 1$개인 집합의 부분집합을 크기마다 센 것입니다. 원소 $k$개인 부분집합의 개수가 $C(n - 1, k)$라는 것은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)입니다.
:::
