---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "부록 A.3.4, Exercise A.3.4.10 (p.555); 4.3절의 오각수 정리의 유도 (pp.228–229) — 문제 '제곱수 등식의 유한한 꼴'의 1은 (a)의 맥마흔 등식에서 m = n, z = 1 인 경우이고 2는 (b)와 발상이 겹친다. 문제 '1의 세제곱근을 넣은 삼중곱'은 삼중곱에서 오각수 정리를 얻는다는 점이 4.3절의 유도와 같고 넣는 값이 다르다"
added: 2026-12-29
---

:::exercise[프랭클린의 대합과 첫 항]
$\mathscr{D}$, $\mathscr{D}^{\circ}$, $\Phi$, $\eta_j$는 [[franklin-involution|프랭클린의 대합]]의 것이다. $\lambda \in \mathscr{D}$에 대하여 $h(\lambda) = \lambda_1 + \ell(\lambda)$로 두자($h(\emptyset) = 0$).

1. $(9, 8, 7, 3)$, $(11, 10, 9, 8)$, $(9, 7, 6, 4, 1)$, $(8, 7, 6, 5)$ 가운데 예외인 것을 찾고, 나머지에는 $\Phi$를 써라.
2. $\lambda \in \mathscr{D}^{\circ}$이면 $h(\Phi(\lambda)) = h(\lambda)$임을 보여라.
3. $n, t \ge 0$이 정수라 하자. $|\lambda| = n$이고 $h(\lambda) = t$인 $\lambda \in \mathscr{D}$에 걸친 $(-1)^{\ell(\lambda)}$의 합은, $|\eta_j| = n$이고 $h(\eta_j) = t$인 정수 $j$가 있으면 $(-1)^j$이고 없으면 $0$임을 보여라. $h(\eta_j)$를 $j$로 나타내고, $n = 12$, $t = 9$에서 목록으로 확인하라.
:::

:::solution
**1.** $(9, 8, 7, 3)$은 $a = 3$, $b = 3$이고 길이가 $4$이므로 예외가 아니며 (가)이다. $3$을 지우고 앞의 세 항에 $1$씩 더하면 $(10, 9, 8)$이다.

$(11, 10, 9, 8)$은 $b = \ell = 4$이고 $a = 8$이 $4$도 $5$도 아니므로 예외가 아니며 (나)이다. 네 항에서 $1$씩 빼고 $4$를 붙이면 $(10, 9, 8, 7, 4)$이다.

$(9, 7, 6, 4, 1)$은 $a = 1$, $b = 1$이고 (가)이다. $1$을 지우고 첫 항에 $1$을 더하면 $(10, 7, 6, 4)$이다.

$(8, 7, 6, 5)$는 $b = \ell = 4$이고 $a = 5 = b + 1$이므로 예외이고 $\eta_{-4}$이다.

**2.** (가)에서는 $a \ge 1$이므로 첫 항이 $1$ 늘고 길이가 $1$ 준다. (나)에서는 $b \ge 1$이므로 첫 항이 $1$ 줄고 길이가 $1$ 는다. 어느 쪽이든 첫 항은 조작한 뒤에도 첫 항이므로 $\lambda_1 + \ell(\lambda)$는 그대로이다.

**3.** 대합의 (1)과 2에 의해 $\Phi$는 $|\lambda| = n$, $h(\lambda) = t$인 $\mathscr{D}^{\circ}$의 원소 전체의 집합을 자신으로 보내고, 두 번 쓰면 항등함수이며, 길이를 $1$만큼 바꾼다. 따라서 이 집합의 원소는 부호 $(-1)^{\ell(\lambda)}$가 반대인 것끼리 둘씩 짝지어지고 합은 $0$이다. 남는 것은 예외인 분할이다. (2)에 의해 그것은 $\eta_j$들이고 $|\eta_j| = \omega(j)$, $\ell(\eta_j) = |j|$이다. [[generalized-pentagonal-numbers|오각수]]의 (4)에 의해 $\omega(j) = n$인 $j$는 많아야 하나이므로, 합은 그런 $j$가 있고 $h(\eta_j) = t$이면 $(-1)^{|j|} = (-1)^j$이고 아니면 $0$이다.

$k \ge 1$이면 $h(\eta_k) = (2k - 1) + k = 3k - 1$이고 $h(\eta_{-k}) = 2k + k = 3k$이며, $h(\eta_0) = 0$이다.

$12 = \omega(3)$이고 $h(\eta_3) = 8 \ne 9$이므로 $n = 12$, $t = 9$에서 합은 $0$이다. 실제로 항이 서로 다르고 첫 항과 길이의 합이 $9$인 $12$의 분할은 $(7, 5)$, $(6, 5, 1)$, $(6, 4, 2)$, $(5, 4, 2, 1)$이고 길이가 짝수인 것과 홀수인 것이 둘씩이다.
:::

:::exercise[항이 서로 다른 분할의 개수의 점화식]
항이 서로 다른 $n$의 분할의 개수를 $D(n)$으로 쓰고 $n < 0$이면 $D(n) = 0$으로 둔다. 이 기호는 이 단원의 연습문제에서만 쓴다.

1. $n \ge 0$인 정수에 대하여
   $$
   \sum_{\substack{j \in \mathbb{Z} \\ \omega(j) \le n}} (-1)^j D(n - \omega(j))
   $$
   은 $n = 2\omega(i)$인 정수 $i$가 있으면 $(-1)^i$이고, 그런 $i$가 없으면 $0$임을 보여라.
2. $D(0), \dots, D(10)$이 $1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10$임을 써서 $D(11)$과 $D(12)$를 구하라.
3. 항이 서로 다른 $12$의 분할 가운데 길이가 짝수인 것과 홀수인 것은 각각 몇 개인가?
:::

:::solution
**1.** [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (iii)에 의해 $\sum_{n \ge 0} D(n) q^n = (-q; q)_{\infty}$이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에 의해
$$
(q; q)_{\infty}\,(-q; q)_{\infty} = (q^2; q^2)_{\infty}
$$
이다. [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (1)에 의해 왼쪽의 $n$차 계수는 구하는 합이고, (3)을 $k = 2$에 쓰면 오른쪽은 $\sum_{i \in \mathbb{Z}} (-1)^i q^{2\omega(i)}$이다. [[generalized-pentagonal-numbers|오각수]]의 (4)에 의해 $2\omega(i) = n$인 $i$는 많아야 하나이므로 $n$차 계수를 견주면 된다.

**2.** $\omega(j) \le 12$인 오각수는 $0, 1, 2, 5, 7, 12$이고 부호는 차례로 $+, -, -, +, +, -$이다. $11$은 홀수이고, $12 = 2 \cdot 6$에서 $6$은 오각수가 아니므로 두 경우 모두 1의 합은 $0$이다. 따라서
$$
\begin{aligned}
D(11) &= D(10) + D(9) \\
&\quad - D(6) - D(4) \\
&= 10 + 8 - 4 - 2 = 12, \\
D(12) &= D(11) + D(10) - D(7) \\
&\quad - D(5) + D(0) \\
&= 12 + 10 - 5 - 3 + 1 = 15
\end{aligned}
$$
이다.

**3.** $12 = \omega(3)$이므로 [[franklin-involution|프랭클린의 대합]]의 (3)에 의해 길이가 짝수인 것의 개수에서 홀수인 것의 개수를 뺀 수는 $(-1)^3 = -1$이다. 합은 2에 의해 $15$이므로 짝수인 것이 $7$개, 홀수인 것이 $8$개이다.
:::

:::exercise[부호를 뺀 오각수의 급수]
$\mathbb{Z}[[{q}]]$에서 생각한다. $D(n)$은 앞 문제의 것이다.

1. 다음을 보여라.
   $$
   \sum_{j \in \mathbb{Z}} q^{\omega(j)} = \frac{(q^2; q^2)_{\infty}\,(q^3; q^3)_{\infty}^2}{(q; q)_{\infty}\,(q^6; q^6)_{\infty}}
   $$
2. $n \ge 0$인 정수에 대하여
   $$
   D(n) + 2 \sum_{k \ge 1} (-1)^k D(n - 3k^2)
   $$
   은 $n$이 오각수이면 $1$, 아니면 $0$임을 보여라. $n = 12$에서 확인하라.
:::

:::solution
**1.** [[jacobi-triple-product|야코비 삼중곱]]의 (3)을 $k = 3$, $l = -1$, $u = 1$로 쓰면
$$
\begin{aligned}
&(q^3; q^3)_{\infty}\,(-q^2; q^3)_{\infty}\,(-q; q^3)_{\infty} \\
&\quad = \sum_{n \in \mathbb{Z}} q^{3n(n+1)/2 - n}
\end{aligned}
$$
이고 오른쪽의 지수는 $\frac{n(3n+1)}{2} = \omega(-n)$이다. $n$을 $-n$으로 바꾸면 오른쪽은 구하는 등식의 왼쪽이다.

[[q-shifted-factorial|q-포흐하머 기호]]의 (4)를 $a = -q$, $m = 1$, $k = 3$에 쓰면
$$
\begin{aligned}
(-q; q)_{\infty} &= (-q; q^3)_{\infty}\,(-q^2; q^3)_{\infty} \\
&\quad \cdot (-q^3; q^3)_{\infty}
\end{aligned}
$$
이다. 따라서 위의 왼쪽은
$$
\frac{(q^3; q^3)_{\infty}\,(-q; q)_{\infty}}{(-q^3; q^3)_{\infty}}
$$
이다. (5)를 $a = q$, $m = 1$과 $a = q^3$, $m = 3$에 쓰면
$$
\begin{aligned}
(-q; q)_{\infty} &= \frac{(q^2; q^2)_{\infty}}{(q; q)_{\infty}}, \\
(-q^3; q^3)_{\infty} &= \frac{(q^6; q^6)_{\infty}}{(q^3; q^3)_{\infty}}
\end{aligned}
$$
이고, 넣으면 구하는 식이다.

**2.** 1의 증명에서
$$
\sum_{j \in \mathbb{Z}} q^{\omega(j)} = (-q; q)_{\infty} \cdot \frac{(q^3; q^3)_{\infty}}{(-q^3; q^3)_{\infty}}
$$
이다. [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (1)의 $q$에 $q^3$을 넣으면([[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1), (2)와 $q$-포흐하머 기호의 (6)) 뒤의 인수는
$$
\begin{aligned}
&\sum_{k \in \mathbb{Z}} (-1)^k q^{3k^2} \\
&\quad = 1 + 2 \sum_{k \ge 1} (-1)^k q^{3k^2}
\end{aligned}
$$
이다. $(-q; q)_{\infty}$의 $n$차 계수는 $D(n)$이므로 오른쪽의 $n$차 계수는 구하는 식이다. 왼쪽의 $n$차 계수는 [[generalized-pentagonal-numbers|오각수]]의 (4)에 의해 $n$이 오각수이면 $1$, 아니면 $0$이다.

$n = 12$이면 $3k^2 \le 12$인 $k \ge 1$은 $1$과 $2$이고, 앞 문제에서 $D(12) = 15$, $D(9) = 8$, $D(0) = 1$이다. $15 - 2 \cdot 8 + 2 \cdot 1 = 1$이고 $12 = \omega(3)$은 오각수이다.
:::

:::exercise[제곱수 등식의 유한한 꼴]
1. $m \ge 0$인 정수에 대하여 $\mathbb{Z}[q]$에서 다음을 보여라.
   $$
   (-q; q^2)_m^2 = \sum_{n=-m}^{m} q^{n^2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^2}
   $$
2. 1에서 $m \to \infty$로 보내어 $\sum_{n \in \mathbb{Z}} q^{n^2} = (q^2; q^2)_{\infty}\,(-q; q^2)_{\infty}^2$을 다시 증명하라. 야코비 삼중곱은 쓰지 않는다.
:::

:::solution
**1.** [[finite-jacobi-triple-product|야코비 삼중곱의 유한한 꼴]]의 (1)을 $S = \mathbb{Z}[q]$, $x = y = q$, $Q = q^2$, $l = m$으로 쓴다. $xy = Q$이므로 쓸 수 있고, 왼쪽은 $(-q; q^2)_m^2$이다. 오른쪽의 두 합에서 q-이항계수에 곱해진 것은 $q^n \cdot q^{n(n-1)} = q^{n^2}$이므로, 첫째 합은 $0 \le n \le m$에 걸친 $q^{n^2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^2}$의 합이고 둘째 합은 $1 \le n \le m$에 걸친 $q^{n^2} \genfrac{[}{]}{0pt}{}{2m}{m-n}_{q^2}$의 합이다. 둘째 합에서 $n$을 $-n$으로 바꾸어 합치면 된다. $q$는 $\mathbb{Z}[q]$의 가역원이 아니므로, 가역원 $z$를 쓰는 (3)에 $z = q^{-1}$을 넣을 수는 없다.

**2.** 1의 등식을 $\mathbb{Z}[[{q}]]$에서 읽는다. [[q-shifted-factorial|q-포흐하머 기호]]의 (2)와 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (4)에 의해 왼쪽은 $(-q; q^2)_{\infty}^2$으로 간다.

$m \ge 0$과 $n \in \mathbb{Z}$에 대하여 $f_{m,n} = q^{n^2} \genfrac{[}{]}{0pt}{}{2m}{m+n}_{q^2}$로 두자. $|n| > m$이면 [[q-binomial-coefficient|q-이항계수]]의 (2)에 의해 $f_{m,n} = 0$이므로 1의 오른쪽은 $\sum_{n \in \mathbb{Z}} f_{m,n}$이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (7)의 두 조건을 확인한다. (가) $n$을 고정하면 [[limits-of-q-binomial-coefficients|q-이항계수의 계수별 극한]]의 (4)에 의해 $m \to \infty$일 때 $f_{m,n}$은 $\frac{q^{n^2}}{(q^2; q^2)_{\infty}}$로 간다. (나) $N \ge 0$이면 $|n| > N$인 모든 $n$에서 $n^2 > N$이므로 모든 $m$에서 $f_{m,n}$의 $N$차까지의 계수가 $0$이다. 따라서 (7)과 (5)의 (ii)에 의해 오른쪽은
$$
\frac{1}{(q^2; q^2)_{\infty}} \sum_{n \in \mathbb{Z}} q^{n^2}
$$
으로 간다. 극한은 하나뿐이므로 두 극한이 같고, 양쪽에 $(q^2; q^2)_{\infty}$를 곱하면 된다.
:::

:::exercise[삼각수 둘의 합]
$\mathbb{Z}[[{q}]]$에서 $\psi = \sum_{a \ge 0} q^{a(a+1)/2}$, $\theta = \sum_{m \in \mathbb{Z}} q^{m^2}$이라 하자. 두 이름은 이 문제에서만 쓴다.

1. $\psi^2 = \theta\,\psi(q^2)$임을 보여라. $\psi(q^2)$은 $\psi$의 $q$에 $q^2$을 넣은 멱급수이다.
2. $n \ge 0$인 정수에 대하여, $n = \frac{a(a+1)}{2} + \frac{b(b+1)}{2}$인 $0$ 이상인 정수의 순서쌍 $(a, b)$의 개수는 $n = m^2 + a(a + 1)$인 정수 $m$과 $0$ 이상인 정수 $a$의 순서쌍 $(m, a)$의 개수와 같음을 보여라. $n = 6$에서 확인하라.
:::

:::solution
**1.** 자연수 $k$에 대하여 $E_k = (q^k; q^k)_{\infty}$로 쓰자. 이 이름도 이 문제에서만 쓴다. $E_k$는 모두 상수항이 $1$이어서 가역이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (4)에 의해 $(q; q^2)_{\infty} = \frac{E_1}{E_2}$이고, $q$에 $q^2$을 넣으면 $(q^2; q^4)_{\infty} = \frac{E_2}{E_4}$이다. (5)를 $a = q$, $m = 2$에 쓰면 $(q^2; q^4)_{\infty} = (q; q^2)_{\infty}\,(-q; q^2)_{\infty}$이므로
$$
(-q; q^2)_{\infty} = \frac{E_2^2}{E_1 E_4}
$$
이다.

[[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (3)과 (2)에 의해
$$
\begin{aligned}
\psi &= \frac{E_2}{(q; q^2)_{\infty}} = \frac{E_2^2}{E_1}, \\
\theta &= E_2\,(-q; q^2)_{\infty}^2 = \frac{E_2^5}{E_1^2 E_4^2}
\end{aligned}
$$
이다. 첫째 식의 $q$에 $q^2$을 넣으면 $\psi(q^2) = \frac{E_4^2}{E_2}$이다. 따라서
$$
\theta\,\psi(q^2) = \frac{E_2^5}{E_1^2 E_4^2} \cdot \frac{E_4^2}{E_2} = \frac{E_2^4}{E_1^2} = \psi^2
$$
이다.

**2.** $\psi(q^2) = \sum_{a \ge 0} q^{a(a+1)}$이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)에 의해 $\psi^2$은 쌍 $(a, b)$에 걸친 $q^{a(a+1)/2 + b(b+1)/2}$의 합이고 $\theta\,\psi(q^2)$은 쌍 $(m, a)$에 걸친 $q^{m^2 + a(a+1)}$의 합이다. (2)의 (ii)에 의해 $n$차 계수가 두 개수이다.

$n = 6$이면 삼각수 $0, 1, 3, 6$에서 $6 = 0 + 6 = 6 + 0 = 3 + 3$이므로 앞의 개수는 $3$이다. $a(a + 1)$은 $0, 2, 6$이고 $6 - 0$은 제곱수가 아니며 $6 - 2 = 4 = (\pm 2)^2$, $6 - 6 = 0^2$이므로 뒤의 개수도 $2 + 1 = 3$이다.
:::

:::exercise[세제곱 등식이 주는 약수의 합의 점화식]
$0$ 이상인 정수 $k$에 대하여 $T_k = \frac{k(k+1)}{2}$로 쓰자. $n \ge 1$인 정수에 대하여
$$
\sum_{\substack{k \ge 0 \\ T_k < n}} (-1)^k (2k + 1)\,\sigma_1(n - T_k)
$$
은 $n = T_i$인 자연수 $i$가 있으면
$$
(-1)^{i+1}\,\frac{i(i+1)(2i+1)}{6}
$$
이고, 그런 $i$가 없으면 $0$임을 보여라. $n = 6$과 $n = 7$에서 확인하라. $\sigma_1$은 [[divisor-functions|약수의 개수와 합]]의 것이다.
:::

:::solution
$\mathbb{Z}[[{q}]]$에서 $P = (q; q)_{\infty}$, $G = \sum_{n \ge 1} \sigma_1(n) q^n$이라 하자. [[index-operator-on-power-series|계수에 번호를 곱하는 연산자]]의 (1)과 (4)에 의해
$$
\operatorname{idx}(P) = -P \sum_{m \ge 1} \frac{m q^m}{1 - q^m}
$$
이다. $\frac{m q^m}{1 - q^m} = \sum_{j \ge 1} m q^{mj}$이므로 오른쪽 합의 $n$차 계수는 $mj = n$인 쌍 $(m, j)$에 걸친 $m$의 합, 곧 $\sigma_1(n)$이다. 따라서 $\operatorname{idx}(P) = -PG$이고, 다시 (1)에 의해
$$
\operatorname{idx}(P^3) = 3P^2 \operatorname{idx}(P) = -3P^3 G
$$
이다.

[[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)에 의해 $P^3 = \sum_{k \ge 0} (-1)^k (2k + 1) q^{T_k}$이다. $T_0 < T_1 < T_2 < \cdots$이므로 $T_i = n$인 $i$는 많아야 하나이다. $n \ge 1$일 때 $\operatorname{idx}(P^3)$의 $n$차 계수는 $n = T_i$이면 $(-1)^i (2i + 1) T_i$이고 그런 $i$가 없으면 $0$이다. 한편 $-3P^3 G$의 $n$차 계수는 구하는 합에 $-3$을 곱한 것이다. $G$의 상수항이 $0$이므로 $T_k < n$인 $k$만 나온다. 두 계수가 같으므로 $n = T_i$이면 구하는 합은
$$
\begin{aligned}
&-\frac{(-1)^i (2i + 1) T_i}{3} \\
&\quad = (-1)^{i+1}\,\frac{i(i+1)(2i+1)}{6}
\end{aligned}
$$
이고, 아니면 $0$이다.

$n = 6 = T_3$이면 $T_k < 6$인 $T_k$는 $0, 1, 3$이고 합은 $\sigma_1(6) - 3\sigma_1(5) + 5\sigma_1(3) = 12 - 18 + 20 = 14$이고, 식의 값도 $\frac{3 \cdot 4 \cdot 7}{6} = 14$이다. $n = 7$이면 $T_k$는 $0, 1, 3, 6$이고 합은 $\sigma_1(7) - 3\sigma_1(6) + 5\sigma_1(4) - 7\sigma_1(1) = 8 - 36 + 35 - 7 = 0$이다. $7$은 $T_i$ 꼴이 아니다.
:::

:::exercise[1의 세제곱근을 넣은 삼중곱]
$R$이 정역이고 $z \in R$가 $z^2 + z + 1 = 0$과 $z \ne 1$을 만족한다고 하자.

1. $R[[{q}]]$에서 $(q; q)_{\infty}\,(zq; q)_{\infty}\,(z^{-1}q; q)_{\infty} = (q^3; q^3)_{\infty}$임을 보여라.
2. [[jacobi-triple-product|야코비 삼중곱]]의 (2)에서 $(q^3; q^3)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{3\omega(j)}$를 이끌어 내라.
3. $R = \mathbb{C}$로 두어 $\mathbb{Z}[[{q}]]$에서 오각수 정리 $(q; q)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{\omega(j)}$를 다시 증명하라.
4. $R = \mathbb{Z}_3$, $z = 1$이면 $z^2 + z + 1 = 0$이다. 이 경우에 2의 증명은 어디에서 막히는가?
:::

:::solution
$z^3 - 1 = (z - 1)(z^2 + z + 1) = 0$이므로 $z$는 가역이고 $z^{-1} = z^2$이다. 또 $z^2 \ne 1$이다. $z^2 = 1$이면 $z = z^3 = 1$이 되기 때문이다.

**1.** $R[[{q}]]$의 원소 $x$에 대하여 $z + z^2 = -1$과 $z^3 = 1$을 쓰면
$$
\begin{aligned}
&(1 - x)(1 - zx)(1 - z^2 x) \\
&\quad = (1 - x)(1 + x + x^2) \\
&\quad = 1 - x^3
\end{aligned}
$$
이다. $x = q^m$으로 두고 모든 $m \ge 1$에 걸쳐 곱하면 [[formal-infinite-product|형식적 무한곱]]의 (5)에 의해 구하는 등식이다.

**2.** [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해 $(z^{-1}; q)_{\infty} = (1 - z^{-1})\,(z^{-1}q; q)_{\infty}$이다. 그러므로 야코비 삼중곱의 (2)의 첫째 등식의 왼쪽은 1에 의해 $(1 - z^2)\,(q^3; q^3)_{\infty}$이다.

오른쪽의 합 $\sum_{n \in \mathbb{Z}} (-1)^n z^n q^{n(n+1)/2}$에서 $n \ge 0$인 항과 $-n - 1$인 항을 묶는다. 두 지수는 같고 부호는 반대이므로 묶은 것은 $(-1)^n (z^n - z^{-n-1})\,q^{n(n+1)/2}$이다. $z^n$은 $n$을 $3$으로 나눈 나머지로 정해진다.

- $n = 3i$이면 $z^n - z^{-n-1} = 1 - z^{-1} = 1 - z^2$이다.
- $n = 3i + 1$이면 $z - z^{-2} = z - z = 0$이다.
- $n = 3i + 2$이면 $z^2 - z^{-3} = -(1 - z^2)$이다.

$n = 3i$이면 $(-1)^n = (-1)^i$이고 지수는 $\frac{3i(3i+1)}{2} = 3\omega(-i)$이다. $n = 3i + 2$이면 $(-1)^n = (-1)^i$이고 지수는 $\frac{(3i+2)(3i+3)}{2} = 3\omega(i + 1)$이며, 묶은 것은 $(1 - z^2)(-1)^{i+1} q^{3\omega(i+1)}$이다. 따라서 오른쪽은
$$
\begin{aligned}
&(1 - z^2) \Bigl( \sum_{i \ge 0} (-1)^i q^{3\omega(-i)} \\
&\qquad\qquad + \sum_{j \ge 1} (-1)^j q^{3\omega(j)} \Bigr) \\
&\quad = (1 - z^2) \sum_{j \in \mathbb{Z}} (-1)^j q^{3\omega(j)}
\end{aligned}
$$
이다. 양쪽의 계수를 견주면, $R$이 정역이고 $1 - z^2 \ne 0$이므로 $1 - z^2$을 지울 수 있다.

**3.** [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 $z = \omega_3$은 $1$이 아니고 (6)에 의해 $1 + z + z^2 = 0$이다. 따라서 2의 등식이 $\mathbb{C}[[{q}]]$에서 성립한다. 양쪽의 계수는 정수의 $1$의 정수배이고 서로 다른 정수는 $\mathbb{C}$에서도 다르므로, [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (8)의 (i)과 $q$-포흐하머 기호의 (7)에 의해 같은 등식이 $\mathbb{Z}[[{q}]]$에서 성립한다. 이 등식의 두 변은 $(q; q)_{\infty}$와 $\sum_{j \in \mathbb{Z}} (-1)^j q^{\omega(j)}$의 $q$에 $q^3$을 넣은 것이다. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (3)에 의해 이 대입은 단사이므로 두 멱급수가 같다.

**4.** $z = 1$이면 $1 - z^2 = 0$이다. 야코비 삼중곱의 (2)의 두 변이 모두 $0$이 되어 $0 = 0$이라는 것밖에 말하지 않고, 마지막에 $1 - z^2$을 지우는 단계를 할 수 없다. 2의 결론 자체는 $\mathbb{Z}_3$에서도 참이다. 3의 $\mathbb{Z}[[{q}]]$의 등식을 $\mathbb{Z}_3$으로 옮기면 되기 때문이다.
:::
