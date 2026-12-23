---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.3. The hook length formula, Exercise 5.2.3 (a) (p.271) — 문제 '세 사람이 끝까지 앞서거나 비기는 개표 순서'와 같은 종류(직사각형 모양의 표준 타블로를 공식으로 세기). 출처는 행이 둘인 직사각형이고, 이 문제는 행이 셋이다"
added: 2026-12-23
---

:::exercise[(5, 3, 2) 의 훅 길이와 가장 큰 글자의 자리]
$\lambda = (5, 3, 2)$라 하자.

1. 칸마다 훅 길이를 구하고 훅 길이 공식으로 $f^\lambda$를 구하라.
2. $m = 3$으로 두고 $l_1, l_2, l_3$을 써서 $f^\lambda$를 다시 구하라.
3. 모양이 $\lambda$인 표준 타블로 가운데 글자 $10$이 $1$행, $2$행, $3$행에 있는 것은 각각 몇 개인가?
:::

:::solution
1. $\lambda' = (3, 3, 2, 1, 1)$이다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 정의 $\operatorname{h}_\lambda(i, j) = (\lambda_i - j) + (\lambda'_j - i) + 1$로 셈하면 다음과 같다.
   $$
   \begin{array}{c|ccccc}
   & 1 & 2 & 3 & 4 & 5 \\ \hline
   1 & 7 & 6 & 4 & 2 & 1 \\
   2 & 4 & 3 & 1 & & \\
   3 & 2 & 1 & & &
   \end{array}
   $$
   행이 $i$, 열이 $j$이다. 행의 곱은 차례로 $336$, $12$, $2$이므로 훅 길이를 모두 곱하면 $8064$이다. [[hook-length-formula|훅 길이 공식]]의 (1)에 의해
   $$
   f^\lambda = \frac{10!}{8064} = \frac{3628800}{8064} = 450
   $$
   이다.

2. $l_i = \lambda_i + 3 - i$이므로 $l_1 = 7$, $l_2 = 4$, $l_3 = 2$이고 차는 $l_1 - l_2 = 3$, $l_1 - l_3 = 5$, $l_2 - l_3 = 2$이다. [[determinantal-count-of-standard-tableaux|표준 타블로의 개수의 곱 공식]]의 (1)에 의해
   $$
   \begin{aligned}
   f^\lambda &= 10! \cdot \frac{3 \cdot 5 \cdot 2}{7!\,4!\,2!} \\
   &= \frac{3628800 \cdot 30}{5040 \cdot 24 \cdot 2} = 450
   \end{aligned}
   $$
   이다.

3. [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (2)의 (i), (ii)에 의해 $10$은 떼어 낼 수 있는 칸 $c$에 있고, 그 칸이 $c$인 표준 타블로는 $f^{\lambda - c}$개이다. 떼어 낼 수 있는 칸은 $1$행, $2$행, $3$행에 하나씩 있다. 표준 타블로의 개수의 곱 공식의 (3)의 $w_i$는
   $$
   \begin{aligned}
   w_1 &= 7 \cdot \frac{6 - 4}{7 - 4} \cdot \frac{6 - 2}{7 - 2} = \frac{56}{15}, \\
   w_2 &= 4 \cdot \frac{3 - 7}{4 - 7} \cdot \frac{3 - 2}{4 - 2} = \frac{8}{3}, \\
   w_3 &= 2 \cdot \frac{1 - 7}{2 - 7} \cdot \frac{1 - 4}{2 - 4} = \frac{18}{5}
   \end{aligned}
   $$
   이다. (3)의 (i)에 의해 $f^{\lambda - c} = \frac{w_i}{10} \cdot 450 = 45 w_i$이므로 차례로 $168$개, $120$개, $162$개이다. 합은 $450$이다.
:::

:::exercise[(n − 3, 2, 1) 모양 표준 타블로의 개수]
$n \ge 5$인 정수에 대하여 다음을 보여라.
$$
f^{(n - 3, 2, 1)} = \frac{n(n - 2)(n - 4)}{3}
$$
:::

:::solution
$\lambda = (n - 3, 2, 1)$이라 하자. $n - 3 \ge 2$이므로 분할이고, $\lambda'$의 첫 두 항은 $3$, $2$이며 $3 \le j \le n - 3$이면 $\lambda'_j = 1$이다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 정의에 의해 $1$행의 훅 길이는
$$
\begin{aligned}
\operatorname{h}_\lambda(1, 1) &= (n - 4) + 2 + 1 \\
&= n - 1, \\
\operatorname{h}_\lambda(1, 2) &= (n - 5) + 1 + 1 \\
&= n - 3, \\
\operatorname{h}_\lambda(1, j) &= (n - 3 - j) + 0 + 1 \\
&= n - 2 - j
\end{aligned}
$$
이다. 셋째 식은 $3 \le j \le n - 3$일 때이고 그 값은 $n - 5, n - 6, \dots, 1$이다($n = 5$이면 그런 $j$가 없다). $2$행의 훅 길이는 $3$, $1$이고 $3$행의 훅 길이는 $1$이다. 따라서 훅 길이를 모두 곱하면 $3(n - 1)(n - 3)(n - 5)!$이다. $n = 5$이면 $0! = 1$로 읽는다.

$n! = n(n - 1)(n - 2)(n - 3)(n - 4)(n - 5)!$이므로 [[hook-length-formula|훅 길이 공식]]의 (1)에 의해
$$
\begin{aligned}
f^\lambda &= \frac{n!}{3(n - 1)(n - 3)(n - 5)!} \\
&= \frac{n(n - 2)(n - 4)}{3}
\end{aligned}
$$
이다. $n = 5$, $6$에서 값은 $5$, $16$이고, [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (6)의 $f^{(2^2, 1)} = 5$와 [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (4)의 $f^{(3, 2, 1)} = 16$에 맞는다.
:::

:::exercise[훅 길이를 모두 더한 값]
$n \ge 1$이고 $\lambda$는 $n$의 분할이다. $\lambda$의 훅 길이를 모든 칸에 걸쳐 더한 값을 $s(\lambda)$라 하자.

1. $[\lambda]$의 서로 다른 두 칸으로 된 집합 가운데 두 칸이 같은 행이나 같은 열에 있는 것의 개수를 $t(\lambda)$라 할 때, $s(\lambda) = n + t(\lambda)$임을 보여라.
2. $s(\lambda) \le \frac{n(n + 1)}{2}$이고, 등호가 성립하는 것은 정확히 $\lambda = (n)$이거나 $\lambda = (1^n)$일 때임을 보여라.
:::

:::solution
1. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 (1)의 (i)에 의해 $\operatorname{h}_\lambda(c)$는 $c$의 훅의 원소의 개수이다. 훅에서 $c$를 뺀 나머지는 $c$와 같은 행에서 오른쪽에 있거나 같은 열에서 아래쪽에 있는 칸 전체이다. 따라서 $s(\lambda) - n$은, $d$가 $c$와 같은 행에서 $c$의 오른쪽에 있거나 같은 열에서 $c$의 아래쪽에 있는 순서쌍 $(c, d)$의 개수이다. 같은 행이나 같은 열에 있는 서로 다른 두 칸의 집합 $\{c, d\}$마다, 두 칸을 왼쪽 것부터 또는 위쪽 것부터 적은 순서쌍이 정확히 하나 있다. 서로 다른 두 칸이 같은 행과 같은 열에 함께 있을 수는 없으므로 두 가지로 적히는 집합도 없다. 곧 그 순서쌍은 $t(\lambda)$개이다.

2. 칸은 $n$개이므로([[young-diagram|영 그림과 켤레 분할]]의 (1)) 서로 다른 두 칸으로 된 집합은 $\frac{n(n - 1)}{2}$개이고
   $$
   \begin{aligned}
   s(\lambda) &= n + t(\lambda) \\
   &\le n + \frac{n(n - 1)}{2} \\
   &= \frac{n(n + 1)}{2}
   \end{aligned}
   $$
   이다. 등호가 성립하는 것은 정확히 서로 다른 두 칸이 늘 같은 행이나 같은 열에 있을 때이다. $\lambda$가 $(n)$이나 $(1^n)$이면 모든 칸이 한 행이나 한 열에 있으므로 그렇다. 둘 다 아니면 $\lambda_1 \ge 2$이고 $\ell(\lambda) \ge 2$이므로 $(1, 2)$와 $(2, 1)$이 $[\lambda]$의 칸이고, 이 두 칸은 같은 행에도 같은 열에도 있지 않다. 따라서 등호가 성립하지 않는다.
:::

:::exercise[세 사람이 끝까지 앞서거나 비기는 개표 순서]
$k \ge 1$이다. 후보 A, B, C가 저마다 $k$표를 얻은 투표에서 표 $3k$장을 한 장씩 편다. 후보의 이름을 펴는 순서대로 적은 길이 $3k$인 열을 개표 순서라 하자.

1. 표를 몇 장 편 뒤이든 A의 표가 B의 표보다 적지 않고 B의 표가 C의 표보다 적지 않은 개표 순서의 개수가 $f^{(k, k, k)}$임을 보여라.
2. 그 개수가
   $$
   \frac{2 \cdot (3k)!}{k!\,(k + 1)!\,(k + 2)!}
   $$
   임을 보이고, $k = 2$와 $k = 4$일 때의 값을 구하라.
:::

:::solution
1. 개표 순서마다, $x$번째 표가 A, B, C의 $j$번째 표이면 글자 $x$를 각각 $(1, j)$, $(2, j)$, $(3, j)$에 적는다. 세 후보가 $k$표씩 얻으므로 이것은 $(k, k, k)$-타블로이고, 각 행의 글자는 왼쪽에서 오른쪽으로 커진다. 거꾸로 각 행의 글자가 오른쪽으로 커지는 $(k, k, k)$-타블로에서 $x$가 있는 행을 읽으면 개표 순서가 정해지므로, 개표 순서와 그런 타블로는 일대일로 대응한다.

   [[standard-young-tableau|표준 영 타블로와 그 개수]]의 뜻으로 이 타블로가 표준인 것은 정확히 모든 $j$에서 A의 $j$번째 표가 B의 $j$번째 표보다 먼저 나오고, B의 $j$번째 표가 C의 $j$번째 표보다 먼저 나올 때이다. 앞의 조건은 언제나 A의 표가 B의 표보다 적지 않다는 것과 같다. 실제로 A의 $j$번째 표가 B의 $j$번째 표보다 늦으면 B의 $j$번째 표를 편 직후에 A는 $j - 1$표 이하, B는 $j$표이다. 거꾸로 어느 때에 B가 $j$표이고 A가 $j$표보다 적으면, A의 $j$번째 표는 B의 $j$번째 표보다 늦게 나온다. B와 C에서도 같다. 따라서 문제의 개표 순서는 $f^{(k, k, k)}$개이다.

2. [[determinantal-count-of-standard-tableaux|표준 타블로의 개수의 곱 공식]]에서 $n = 3k$, $m = 3$으로 두면 $l_1 = k + 2$, $l_2 = k + 1$, $l_3 = k$이다. 차는 $l_1 - l_2 = 1$, $l_1 - l_3 = 2$, $l_2 - l_3 = 1$이고 그 곱은 $2$이므로 (1)에서 구하는 식을 얻는다. 값은
   $$
   \begin{aligned}
   k = 2 &: \ \frac{2 \cdot 720}{2 \cdot 6 \cdot 24} = 5, \\
   k = 4 &: \ \frac{2 \cdot 479001600}{24 \cdot 120 \cdot 720} = 462
   \end{aligned}
   $$
   이다. $k = 2$일 때의 $5$는 [[hook-length-formula-examples|두 행 분할, 훅 모양 분할과 카탈란 수]]의 (4)의 $f^{(2^3)}$과 맞는다.
:::

:::exercise[훅 길이가 모두 홀수인 분할]
$r \ge 1$인 정수에 대하여 $\delta_r = (r, r - 1, \dots, 2, 1)$이라 하자. $n \ge 1$이고 $\lambda$는 $n$의 분할이다.

1. $\delta_r$의 칸 $(i, j)$의 훅 길이가 $2(r - i - j) + 3$임을 보여라.
2. $\lambda$의 훅 길이가 모두 홀수이면 $\lambda = \delta_r$인 $r \ge 1$이 있음을 보여라.
3. $r \ge 2$이면 $f^{\delta_r}$이 짝수임을 보여라.
:::

:::solution
1. $\delta_r$의 $i$번째 항은 $1 \le i \le r$에서 $r + 1 - i$이므로 $(i, j)$가 칸인 것은 정확히 $i, j \ge 1$이고 $i + j \le r + 1$일 때이다. 이 조건은 $i$와 $j$를 바꾸어도 같으므로 $\delta_r' = \delta_r$이다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 정의에 의해 훅 길이는
   $$
   \begin{aligned}
   &(r + 1 - i - j) \\
   &\quad + (r + 1 - j - i) + 1 \\
   &= 2(r - i - j) + 3
   \end{aligned}
   $$
   이다.

2. $\ell = \ell(\lambda)$라 하자. 먼저 $1 \le i \le \ell$인 모든 $i$에서 $\lambda_i - \lambda_{i+1} \le 1$이다. $\lambda_i - \lambda_{i+1} \ge 2$인 $i$가 있으면 $j = \lambda_i - 1$로 둔다. $j \ge \lambda_{i+1} + 1 \ge 1$이므로 $(i, j)$는 칸이고 $(i + 1, j)$는 칸이 아니어서 $\lambda'_j = i$이다. 따라서 $\operatorname{h}_\lambda(i, j) = 1 + 0 + 1 = 2$가 되어 가정에 어긋난다.

   한 행의 훅 길이의 (1)의 (ii)에 의해 $\lambda'$의 훅 길이도 모두 홀수이므로, 방금 보인 것을 $\lambda'$에 쓰면 $1 \le i \le \lambda_1$에서 $\lambda'_i - \lambda'_{i+1} \le 1$이다. [[young-diagram|영 그림과 켤레 분할]]의 (3)의 (ii), (iii)을 $\lambda'$에 쓰면 $\lambda'_i - \lambda'_{i+1}$은 $\lambda$의 항 가운데 $i$와 같은 것의 개수이다. 곧 $\lambda$에는 같은 항이 두 번 나오지 않고, $1 \le i < \ell$이면 $\lambda_i - \lambda_{i+1} \ge 1$이다.

   그러므로 $1 \le i < \ell$에서 $\lambda_i - \lambda_{i+1} = 1$이고, $\lambda_{\ell+1} = 0$이며 $\lambda_\ell \ge 1$이므로 $\lambda_\ell = 1$이다. 따라서 $\lambda = \delta_\ell$이다.

3. $r \ge 2$이면 $\delta_r$의 크기 $n$은 $3$ 이상이므로 $n!$은 짝수이다. [[hook-length-formula|훅 길이 공식]]의 (1)에서 $f^{\delta_r}$에 훅 길이의 곱을 곱하면 $n!$이다. 1에 의해 훅 길이의 곱은 홀수이고, 두 홀수의 곱은 홀수이므로 $f^{\delta_r}$은 홀수일 수 없다.
:::

:::exercise[훅 길이가 똑같이 나오는 두 분할]
$\lambda = (6, 3, 3, 2)$, $\mu = (5, 5, 2, 1, 1)$이라 하자.

1. 두 분할의 훅 길이를 모두 구하고, 각 수가 나오는 횟수가 두 분할에서 같음을 확인하라.
2. $f^\lambda = f^\mu$임을 보이고 그 값을 구하라.
3. $\mu \ne \lambda$이고 $\mu \ne \lambda'$임을 확인하고, 이 예가 "훅 길이와 그 횟수를 알면 분할을 켤레까지는 되찾을 수 있다"는 추측에 대하여 말해 주는 것을 적어라.
:::

:::solution
1. $\lambda' = (4, 4, 3, 1, 1, 1)$, $\mu' = (5, 3, 2, 2, 2)$이다. [[hook-lengths-in-a-row|한 행의 훅 길이]]의 정의로 셈한 표는 다음과 같다. 행이 $i$, 열이 $j$이고 위가 $\lambda$, 아래가 $\mu$이다.
   $$
   \begin{array}{c|cccccc}
   \lambda & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline
   1 & 9 & 8 & 6 & 3 & 2 & 1 \\
   2 & 5 & 4 & 2 & & & \\
   3 & 4 & 3 & 1 & & & \\
   4 & 2 & 1 & & & &
   \end{array}
   $$
   $$
   \begin{array}{c|ccccc}
   \mu & 1 & 2 & 3 & 4 & 5 \\ \hline
   1 & 9 & 6 & 4 & 3 & 2 \\
   2 & 8 & 5 & 3 & 2 & 1 \\
   3 & 4 & 1 & & & \\
   4 & 2 & & & & \\
   5 & 1 & & & &
   \end{array}
   $$
   두 표에서 모두 $1$, $2$는 세 번씩, $3$, $4$는 두 번씩, $5$, $6$, $8$, $9$는 한 번씩 나온다. 모두 $14$개이다.

2. 두 분할의 크기는 모두 $14$이고 훅 길이의 곱도 같으므로 [[hook-length-formula|훅 길이 공식]]의 (1)에 의해 $f^\lambda = f^\mu$이다. 곱은 $2^3 \cdot 3^2 \cdot 4^2 \cdot 5 \cdot 6 \cdot 8 \cdot 9 = 2488320$이고
   $$
   f^\lambda = \frac{14!}{2488320} = 35035
   $$
   이다.

3. $\mu_1 = 5$인데 $\lambda_1 = 6$, $\lambda'_1 = 4$이므로 $\mu$는 $\lambda$도 $\lambda'$도 아니다. 켤레인 두 분할에서는 훅 길이와 그 횟수가 같다(한 행의 훅 길이의 (1)의 (ii)). 이 예는 그 역이 성립하지 않는다는 것을 보여 준다. 곧 추측은 거짓이다.
:::
