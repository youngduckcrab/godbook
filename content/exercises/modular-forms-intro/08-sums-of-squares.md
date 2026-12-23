---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[방법의 개수 셈하기]
다음 값을 구하여라.

1. $r_4(60)$
2. $r_4(2026)$. $1013$이 소수라는 것을 써도 된다.
3. $r_8(6)$
4. $r_8(21)$
:::

:::solution
1번과 2번은 [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (3), 3번과 4번은 [[sums-of-eight-squares|여덟 제곱수의 합]]의 (2)를 쓴다.

1. $60 = 2^2 \cdot 15$이고 $\sigma_1(15) = 1 + 3 + 5 + 15 = 24$이므로 $r_4(60) = 24 \cdot 24 = 576$이다.
2. $2026 = 2 \cdot 1013$이고 $\sigma_1(1013) = 1014$이므로 $r_4(2026) = 24 \cdot 1014 = 24336$이다.
3. $6$은 짝수이므로 약수 $e$의 항의 부호는 $(-1)^e$이다.
   $$
   \begin{aligned}
   r_8(6) &= 16\,(-1 + 8 - 27 + 216) \\
   &= 16 \cdot 196 = 3136
   \end{aligned}
   $$
   이다.
4. $21$은 홀수이므로 $r_8(21) = 16\,\sigma_3(21)$이다. $\sigma_3(21) = \sigma_3(3)\,\sigma_3(7) = 28 \cdot 344 = 9632$이므로 $r_8(21) = 154112$이다.
:::

:::exercise[홀수 네 개의 제곱과 삼각수]
$m$이 홀수인 자연수라 하자.

1. $x_1^2 + x_2^2 + x_3^2 + x_4^2 = 4m$인 정수의 열 $(x_1, x_2, x_3, x_4)$에서, 네 항은 모두 짝수이거나 모두 홀수임을 보여라.
2. 네 항이 모두 홀수인 열은 $16\,\sigma_1(m)$개임을 보여라.
3. $0$ 이상인 정수 $k$에 대하여 $\frac{k(k+1)}{2}$ 꼴인 수를 삼각수라 하자. $n$이 $0$ 이상인 정수일 때
   $$
   \begin{aligned}
   &\frac{k_1(k_1+1)}{2} + \frac{k_2(k_2+1)}{2} \\
   &\ + \frac{k_3(k_3+1)}{2} + \frac{k_4(k_4+1)}{2} \\
   &\quad = n
   \end{aligned}
   $$
   인 $0$ 이상인 정수의 열 $(k_1, k_2, k_3, k_4)$는 $\sigma_1(2n + 1)$개임을 보여라.
:::

:::solution
1. 정수의 제곱은 짝수이면 $4$의 배수이고 홀수이면 법 $4$로 $1$과 합동이다. 네 항 가운데 홀수의 개수를 $h$라 하면 $h \equiv 4m \equiv 0 \pmod 4$이고 $0 \le h \le 4$이므로 $h$는 $0$이거나 $4$이다.
2. [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (3)에 의해 열은 모두 $r_4(2^2 m) = 24\,\sigma_1(m)$개이다. 네 항이 모두 짝수인 열은 $x_j = 2y_j$로 쓰면 $y_1^2 + y_2^2 + y_3^2 + y_4^2 = m$인 열과 하나씩 짝지어지므로 $r_4(m) = 8\,\sigma_1(m)$개이다. 1번에 의해 나머지 $16\,\sigma_1(m)$개가 네 항이 모두 홀수인 열이다.
3. 등식의 양변에 $8$을 곱하고 $4$를 더하면 $4k(k + 1) + 1 = (2k + 1)^2$이므로
   $$
   \begin{aligned}
   &(2k_1 + 1)^2 + (2k_2 + 1)^2 \\
   &\quad + (2k_3 + 1)^2 + (2k_4 + 1)^2 \\
   &\quad = 4(2n + 1)
   \end{aligned}
   $$
   과 같은 말이다. 그러므로 구하는 개수는 제곱의 합이 $4m$($m = 2n + 1$)이고 네 항이 모두 양의 홀수인 열의 개수이다. 네 항이 모두 홀수이면 어느 항도 $0$이 아니므로, 부호를 정하는 $2^4 = 16$가지를 묶으면 2번의 열 $16\,\sigma_1(m)$개는 양의 홀수의 열 하나마다 $16$개씩이다. 따라서 $\sigma_1(2n + 1)$개이다.

$n = 1$이면 네 자리 가운데 하나만 $1$이고 나머지가 $0$인 $4$개이고, $\sigma_1(3) = 4$이다. 모든 자연수 $n$에서 $\sigma_1(2n+1) \ge 1$이므로, 모든 자연수는 삼각수 네 개의 합이다.
:::

:::exercise[소수의 제곱을 쓰는 방법]
$p$가 $2$가 아닌 소수라 하자.

1. $r_4(p^2) = 8(p^2 + p + 1)$임을 보여라.
2. $x_1^2 + x_2^2 + x_3^2 + x_4^2 = p^2$이고 네 정수를 모두 나누는 자연수가 $1$뿐인 열 $(x_1, x_2, x_3, x_4)$는 $8p(p + 1)$개임을 보여라.
3. $p = 3$일 때 2번의 열을 모두 말하여라.
:::

:::solution
1. $p^2$은 홀수이고 양의 약수는 $1$, $p$, $p^2$이므로 [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (3)에 의해 $r_4(p^2) = 8\,\sigma_1(p^2) = 8(1 + p + p^2)$이다.
2. 자연수 $e > 1$이 네 정수를 모두 나누면 $e^2 \mid p^2$이다. $e$의 소인수는 $p^2$을 나누므로 $p$이고, 따라서 $p$가 네 정수를 모두 나눈다. 이때 $x_j = py_j$로 쓰면 $y_1^2 + y_2^2 + y_3^2 + y_4^2 = 1$이고, 이런 열은 $r_4(1) = 8$개이다. 거꾸로 이 $8$개에서 얻은 열은 모두 $p$로 나누어떨어진다. 그러므로 구하는 개수는 $8(1 + p + p^2) - 8 = 8p(p + 1)$이다.
3. 개수는 $8 \cdot 3 \cdot 4 = 96$이다. 제곱이 $9$ 이하인 정수의 절댓값은 $0$, $1$, $2$, $3$이다. $3$이 들어가면 나머지는 모두 $0$이라 네 수가 $3$으로 나누어떨어지므로 뺀다. $0$, $1$, $4$ 가운데 네 개를 더해 $9$가 되려면 $4$가 둘, $1$이 하나, $0$이 하나여야 한다($4$가 하나 이하이면 합이 $7$ 이하이고, 셋 이상이면 $12$ 이상이다). 절댓값이 $2$, $2$, $1$, $0$인 네 수를 늘어놓는 방법이 $12$가지, $0$이 아닌 세 수의 부호가 $8$가지이므로 모두 $96$개이고, 1번과 2번에서 셈한 값과 맞는다.
:::

:::exercise[두 함수 r₄(n)/8 과 r₈(n)/16]
자연수 $n$에서의 값이 각각
$$
A(n) = \frac{r_4(n)}{8}, \qquad B(n) = \frac{r_8(n)}{16}
$$
인 두 함수를 생각한다.

1. $m$과 $n$이 서로소인 자연수이면 $A(mn) = A(m)\,A(n)$임을 보여라.
2. $m$과 $n$이 서로소인 자연수이면 $B(mn) = B(m)\,B(n)$임을 보여라.
3. $m$과 $n$이 서로소라는 가정을 빼면 1번과 2번이 모두 성립하지 않음을 보여라.
:::

:::solution
$m$과 $n$이 서로소이면 둘 가운데 적어도 하나는 홀수이다. 두 등식은 $m$과 $n$을 바꾸어도 같으므로 $n$이 홀수라 하고, $m = 2^s m_1$($s \ge 0$, $m_1$은 홀수)이라 하자. $m_1$과 $n$은 서로소이고, $\sigma_1$과 $\sigma_3$은 곱셈적이다([[divisor-power-sums|약수의 거듭제곱의 합]]의 (3)).

1. [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (3)에 의해, 홀수 $u$에서 $A(u) = \sigma_1(u)$이고 $s \ge 1$이면 $A(2^s u) = 3\,\sigma_1(u)$이다. $s = 0$이면 $A(mn) = \sigma_1(m)\,\sigma_1(n)$이고, $s \ge 1$이면
   $$
   \begin{aligned}
   A(mn) &= 3\,\sigma_1(m_1 n) \\
   &= 3\,\sigma_1(m_1)\,\sigma_1(n)
   \end{aligned}
   $$
   이므로 두 경우 모두 $A(m)\,A(n)$이다.
2. [[sums-of-eight-squares|여덟 제곱수의 합]]의 (2)에 의해
   $$
   \begin{aligned}
   B(N) &= \sigma_3(N) - 2\,\sigma_3\Bigl(\frac{N}{2}\Bigr) \\
   &\quad + 16\,\sigma_3\Bigl(\frac{N}{4}\Bigr)
   \end{aligned}
   $$
   이고, $N/2$나 $N/4$가 자연수가 아니면 그 항은 $0$이다. $n$이 홀수이므로 $\frac{mn}{2}$가 자연수인 것은 $\frac{m}{2}$가 자연수인 것과 같고, 그때 $\frac{m}{2}$와 $n$은 서로소이다. $\frac{m}{4}$도 마찬가지이다. 그래서 $N = mn$인 세 항은 모두 $N = m$인 항의 $\sigma_3(n)$배이고 $B(mn) = B(m)\,\sigma_3(n)$이다. $n$이 홀수이므로 $\sigma_3(n) = B(n)$이다.
3. $m = n = 2$로 잡는다. $r_4(2) = r_4(4) = 24$이므로([[four-square-count-examples|네 제곱수를 세는 예]]의 (1)) $A(2)^2 = 9$이고 $A(4) = 3$이다. 또 2번의 식에서
   $$
   \begin{aligned}
   B(2) &= 9 - 2 = 7, \\
   B(4) &= 73 - 2 \cdot 9 + 16 = 71
   \end{aligned}
   $$
   이므로 $B(2)^2 = 49 \ne B(4)$이다.
:::

:::exercise[E₄(2i) 와 E₄(i) 의 비]
$u = \mathbf{E}_4(i)$, $v = \mathbf{E}_4(2i)$라 하자.

1. $\mathbf{E}_4\bigl(\frac{i}{2}\bigr) = 16v$이고 $\mathbf{E}_4\bigl(\frac{1 + i}{2}\bigr) = -4u$임을 보여라.
2. $\mathbf{\Theta}(1 + i)^4 = \frac{1}{2}\,\mathbf{\Theta}(i)^4$임을 보여라.
3. 다음을 보여라.
   $$
   v = \frac{11}{16}\,u, \qquad \mathbf{\Theta}(i)^8 = \frac{4}{3}\,u
   $$
:::

:::solution
1. $\mathbf{E}_4 \in \mathbf{M}_4$이고 $\frac{i}{2} = -\frac{1}{2i}$이므로 $\mathbf{E}_4\bigl(\frac{i}{2}\bigr) = (2i)^4 v = 16v$이다. 또 $\begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \cdot i = \frac{i}{i + 1} = \frac{1 + i}{2}$이고 아랫줄이 $(1, 1)$이므로 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)에 의해 $\mathbf{E}_4\bigl(\frac{1+i}{2}\bigr) = (1 + i)^4 u = -4u$이다.
2. [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (5)에 $z = i$를 넣는다. $-i^{-2} = 1$이고 $1 - \frac{1}{i} = 1 + i$이므로
   $$
   \mathbf{\Theta}(i)^4 - \mathbf{\Theta}(1 + i)^4 = \mathbf{\Theta}(1 + i)^4
   $$
   이다.
3. [[sums-of-eight-squares|여덟 제곱수의 합]]의 (1)에 $z = i$와 $z = 1 + i$를 넣는다. $\mathbf{E}_4$의 주기는 $1$이므로 $\mathbf{E}_4(1 + i) = u$, $\mathbf{E}_4(2 + 2i) = v$이다. 1번에 의해
   $$
   \begin{aligned}
   &15\,\mathbf{\Theta}(i)^8 = 16v - 2u + 16v \\
   &\quad = 32v - 2u, \\
   &15\,\mathbf{\Theta}(1 + i)^8 \\
   &\quad = -4u - 2u + 16v \\
   &\quad = 16v - 6u
   \end{aligned}
   $$
   이다. 2번에 의해 $\mathbf{\Theta}(1 + i)^8 = \frac{1}{4}\,\mathbf{\Theta}(i)^8$이므로
   $$
   4(16v - 6u) = 32v - 2u
   $$
   이고, 정리하면 $32v = 22u$이다. 곧 $v = \frac{11}{16}u$이고
   $$
   15\,\mathbf{\Theta}(i)^8 = 22u - 2u = 20u
   $$
   이다.

수로 확인하면 $u$는 약 $1.455763$, $v$는 약 $1.000837$이고 $\frac{v}{u}$는 약 $0.6875$이다.
:::

:::exercise[세타 함수의 네제곱을 정하는 조건]
정칙함수 $f : \mathfrak{H} \to \mathbb{C}$가 모든 $z \in \mathfrak{H}$에서 $f(z + 2) = f(z)$, $f(-1/z) = -z^2 f(z)$라 하자. $\mathsf{r} = \exp(\pi i z)$로 쓴다.

1. 복소수 $\alpha$와 양의 실수 $c$, 실수 $C$가 있어 $\operatorname{Im} z \ge c$인 모든 $z$에서
   $$
   \begin{aligned}
   |f(z) - \alpha| &\le C\,|\mathsf{r}|, \\
   |f(z + 1) - \alpha| &\le C\,|\mathsf{r}|, \\
   \Bigl|z^{-2} f\Bigl(1 - \frac{1}{z}\Bigr)\Bigr| &\le C\,|\mathsf{r}|
   \end{aligned}
   $$
   이면 $f = \alpha\,\mathbf{\Theta}^4$임을 보여라.
2. 세 부등식을 가정하지 않으면 $f$가 $\mathbf{\Theta}^4$의 상수배가 아닐 수도 있음을 보여라.
:::

:::solution
1. $g = f - \alpha\,\mathbf{\Theta}^4$이라 하자. [[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (3)과 [[theta-fourth-power-under-s|세타 함수의 네제곱의 변환]]의 (1)에 의해 $\mathbf{\Theta}^4$도 $f$와 같은 두 등식을 만족하므로, $g$는 정칙함수이고 $g(z + 2) = g(z)$, $g(-1/z) = -z^2 g(z)$이다. 곧 $g$는 [[product-of-three-transforms|세 변환의 곱]]에서 $k = 2$, $\varepsilon = -1$인 함수이다.

   $\operatorname{Im} z \ge c$라 하자. 상반평면의 세타 함수의 (7)에 $s = 4$를 넣으면 $|\mathbf{\Theta}(z)^4 - 1|$과 $|\mathbf{\Theta}(z + 1)^4 - 1|$은 $|\mathsf{r}|$의 상수배 이하이고, [[theta-at-the-cusp-one|1 가까이에서의 세타 함수]]의 (4)에 $m = 1$을 넣으면 $\bigl|z^{-2}\,\mathbf{\Theta}\bigl(1 - \frac{1}{z}\bigr)^4\bigr|$도 그러하다. 세 상수는 $c$만으로 정해진다.
   $$
   \begin{aligned}
   g(z) &= (f(z) - \alpha) \\
   &\quad - \alpha\,(\mathbf{\Theta}(z)^4 - 1)
   \end{aligned}
   $$
   이고 $g(z + 1)$도 같은 꼴이므로, 가정과 삼각부등식에 의해 $|g(z)|$, $|g(z + 1)|$, $\bigl|z^{-2}g\bigl(1 - \frac{1}{z}\bigr)\bigr|$은 모두 $|\mathsf{r}|$의 한 상수배 이하이다. 이것이 세 변환의 곱의 (3)의 가정이고 $k = 2$이므로, 같은 항목의 (4)에 의해 $g$는 영함수이다.
2. $f = \mathbf{\Theta}^4\,\mathsf{j}$로 잡는다. [[j-function|j-함수]]의 (1)에 의해 $\mathsf{j}(z + 2) = \mathsf{j}(z)$이고 $\mathsf{j}(-1/z) = \mathsf{j}(z)$이므로 $f$는 정칙함수이고 두 등식을 만족한다. $f = \beta\,\mathbf{\Theta}^4$인 복소수 $\beta$가 있다고 하자. 상반평면의 세타 함수의 (7)에 의해 허수부가 어떤 실수보다 큰 모든 $z$에서 $\mathbf{\Theta}(z)^4 \ne 0$이고, 그런 $z$에서 $\mathsf{j}(z) = \beta$가 된다. 이것은 j-함수의 (5)와 어긋난다.

1번에서 $f$를 [[weight-two-function-for-four-squares|네 제곱수를 세는 무게 2 의 함수]]의 $\mathbf{\Phi}$로, $\alpha$를 $1$로 잡으면 야코비의 네 제곱수 정리의 등식이 된다.
:::

:::exercise[제곱수를 하나 더하기]
1. $s$가 자연수이고 $n$이 $0$ 이상인 정수이면
   $$
   r_{s+1}(n) = \sum_{\substack{x \in \mathbb{Z} \\ x^2 \le n}} r_s(n - x^2)
   $$
   임을 보여라.
2. $r_5(5)$, $r_5(7)$, $r_5(10)$을 구하여라.
3. $k$가 $0$ 이상인 정수이고 $n$이 $k^2 < n$인 자연수이면 $r_5(n) \ge 8(2k + 1)$임을 보여라.
:::

:::solution
1. $x_1^2 + \cdots + x_{s+1}^2 = n$인 열을 마지막 항 $x = x_{s+1}$의 값에 따라 나눈다. $x^2 \le n$이고, 마지막 항이 $x$인 열은 $x_1^2 + \cdots + x_s^2 = n - x^2$인 열 $(x_1, \dots, x_s)$와 하나씩 짝지어지므로 $r_s(n - x^2)$개이다.
2. [[four-square-count-examples|네 제곱수를 세는 예]]의 (1)의 값을 쓴다. $x$와 $-x$의 항은 같다.
   $$
   \begin{aligned}
   r_5(5) &= r_4(5) + 2r_4(4) \\
   &\quad + 2r_4(1) \\
   &= 48 + 48 + 16 = 112, \\
   r_5(7) &= r_4(7) + 2r_4(6) \\
   &\quad + 2r_4(3) \\
   &= 64 + 192 + 64 = 320, \\
   r_5(10) &= r_4(10) + 2r_4(9) \\
   &\quad + 2r_4(6) + 2r_4(1) \\
   &= 144 + 208 \\
   &\quad + 192 + 16 = 560
   \end{aligned}
   $$
   이다.
3. $-k \le x \le k$인 정수 $x$는 $2k + 1$개이고, 그런 $x$에서 $n - x^2 \ge n - k^2 \ge 1$이다. [[jacobi-four-square-theorem|야코비의 네 제곱수 정리]]의 (4)에 의해 $r_4(n - x^2) \ge 8$이다. 1번의 합에서 이 항들만 남기면 주장을 얻는다.

3번에서 $k^2 < n$을 $k^2 \le n$으로 바꾸면 $x^2 = n$인 항에서 $r_4(0) = 1$이 나와서 같은 논법이 통하지 않는다. $n = 1$, $k = 1$이면 $r_5(1) = 10$이고 $8 \cdot 3 = 24$보다 작다.
:::
