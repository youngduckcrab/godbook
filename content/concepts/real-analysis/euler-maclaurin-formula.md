---
title: 오일러–매클로린 공식
title_en: The Euler–Maclaurin Formula
aliases: [오일러–매클로린 공식, 사다리꼴 공식의 오차의 전개, Euler–Maclaurin formula, Euler–Maclaurin summation formula, asymptotic error of the trapezoidal rule]
kind: theorem
field: real-analysis
msc: ["65B15", "65D30", "41A80"]
level: undergrad
summary: "2m 번 연속미분가능한 함수에서 합성 사다리꼴 공식의 값과 적분의 차를, 칸의 길이의 짝수 거듭제곱에 두 끝점에서의 홀수 계 도함수의 차를 곱한 항들과 나머지항으로 적는다. 나머지항을 베르누이 다항함수가 든 적분과 2m 계 도함수의 어떤 점에서의 값의 두 꼴로 나타내고, 정수에서의 값의 합을 적분으로 어림하는 꼴을 따름으로 얻는다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, absolute-value, power-of-a-real-number, mathematical-induction, interval, finite-sum-of-reals, linearity-and-order-of-finite-sums, telescoping-sum, factorial-from-zero, floor-function, continuous-function, extreme-value-theorem, intermediate-value-theorem, derivative, chain-rule, higher-derivative, rules-for-higher-derivatives-of-real-functions, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, continuous-implies-integrable, fundamental-theorem-of-calculus-first-form, integration-by-parts, change-of-variables, polynomial-function, definition-of-pi, bernoulli-polynomials, trapezoidal-and-simpson-rules]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Bernoulli Polynomials 절, diff_int.tex:2184–2340"
    checked: original
    note: "N = 1 인 경우를 어떤 점에서의 도함수의 값이 든 나머지항으로 진술하고, 0 부터 1 까지의 구간으로 옮겨 부분적분을 되풀이하는 귀납으로 증명한다. 이 항목의 증명도 같은 길이고, 나머지항에서는 적분의 평균값 정리 대신 도함수의 최솟값과 최댓값으로 부등식을 만든다. 출처의 식 BePo4 와 BePo11 은 합을 j = 0 에서 시작해 정의되지 않는 도함수 f^{(−1)} 이 나오는데, 증명의 식 BePo12induct 처럼 j = 1 에서 시작해야 한다. 증명의 끝에서 B_n(0) 으로 적은 것은 B_{2n}(0) 이다."
  - ref: vaes-numerical-analysis
    loc: "Richardson extrapolation and Romberg's method 절, notes/mainmatter/numerical_integration.typ:666–712"
    checked: original
    note: "합성 사다리꼴 공식의 값이 h 의 짝수 거듭제곱으로 전개된다는 것을 칸마다의 테일러 전개로 보인다. 계수를 베르누이 수와 끝점에서의 도함수로 적지는 않는다."
  - ref: villarino-mertens-proof
    loc: "3.2 Euler-Maclurin and Stirling, Theorem 7 (Euler-Maclaurin), (3.2.1), p.8"
    checked: original
    note: "한 번 연속미분가능한 함수의 값의 합을 적분과 (t − [t])f ′(t) 의 적분으로 적는 식을 증명 없이 인용한다. 상한이 정수일 때 (가)의 r = 1 을 얻는 첫 부분적분과 같은 계산이고, 출처의 식은 t − [t] 에서 1/2 을 빼지 않은 꼴이다."
  - ref: demanet-townsend-extrapolation
    loc: "3. How good is equally spaced least squares polynomial fitting?, Theorem 3.1 의 증명 (p.11)"
    checked: original
    note: "사다리꼴 공식의 오차를 끝점에서의 홀수 계 도함수의 차와 베르누이 수로 적는 식을 다른 문헌에서 인용해 다항식의 곱에 쓴다. 다항식이라 합이 유한하고 나머지항이 없다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수, $N$과 $m$은 자연수이고 $h = (b - a)/N$이다. $f : [a, b] \to \mathbb{R}$는 $2m$번 연속미분가능하다([[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]). $\operatorname{Trap}_N(f)$는 [[trapezoidal-and-simpson-rules|사다리꼴 공식]]의 값, $\operatorname{Ber}_n$은 [[bernoulli-polynomials|베르누이 다항함수]], $\lfloor u \rfloor$는 [[floor-function|바닥 함수]]의 값이다. $[a, b]$의 $x$에 대하여 $u_x = (x - a)/h$로 두고, $x$에서의 값이
$$
\begin{aligned}
&\kappa_m(x) = \operatorname{Ber}_{2m}(0) \\
&\quad - \operatorname{Ber}_{2m}\bigl(u_x - \lfloor u_x \rfloor\bigr)
\end{aligned}
$$
인 함수를 $\kappa_m : [a, b] \to \mathbb{R}$라 하자. $\kappa_m$은 이 항목에서만 쓰는 이름이다. 다음이 성립한다.

1. (**오일러–매클로린 공식**) $\kappa_m$은 연속함수이고
   $$
   \begin{aligned}
   &\operatorname{Trap}_N(f) = \int_a^b f \\
   &\quad + \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!}h^{2k} \\
   &\qquad \cdot \bigl(f^{(2k-1)}(b) - f^{(2k-1)}(a)\bigr) \\
   &\quad + R_m
   \end{aligned}
   $$
   이다. 여기서
   $$
   R_m = \frac{h^{2m}}{(2m)!}\int_a^b \kappa_m f^{(2m)}
   $$
   이다. $m = 1$이면 가운데의 합은 빈 합이다.
2. (나머지항) $[a, b]$의 어떤 $\xi$에서
   $$
   \begin{aligned}
   &R_m = \frac{\operatorname{Ber}_{2m}(0)}{(2m)!} \\
   &\quad \cdot h^{2m}(b - a)f^{(2m)}(\xi)
   \end{aligned}
   $$
   이다. 따라서 $[a, b]$의 모든 점에서 $|f^{(2m)}| \le K$이면
   $$
   |R_m| \le 4(b - a)K\Bigl(\frac{h}{2\pi}\Bigr)^{2m}
   $$
   이다.
3. (처음 두 경우) $m = 1$이면 (1)과 (2)는
   $$
   \begin{aligned}
   &\operatorname{Trap}_N(f) = \int_a^b f \\
   &\quad + \frac{(b - a)h^2}{12}f''(\xi)
   \end{aligned}
   $$
   이고, 사다리꼴 공식, 중점 공식, 심프슨 공식의 (2)의 (i)의 둘째 식과 같다. $m = 2$이면
   $$
   \begin{aligned}
   &\operatorname{Trap}_N(f) = \int_a^b f \\
   &\quad + \frac{h^2}{12}\bigl(f'(b) - f'(a)\bigr) \\
   &\quad - \frac{(b - a)h^4}{720}f^{(4)}(\xi)
   \end{aligned}
   $$
   이다.
4. (정수에서의 값의 합) $p < q$가 정수이고 $g : [p, q] \to \mathbb{R}$가 $2m$번 연속미분가능하면
   $$
   \begin{aligned}
   &\sum_{j=p}^{q} g(j) = \int_p^q g + \frac{g(p) + g(q)}{2} \\
   &\quad + \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!} \\
   &\qquad \cdot \bigl(g^{(2k-1)}(q) - g^{(2k-1)}(p)\bigr) \\
   &\quad + \frac{\operatorname{Ber}_{2m}(0)}{(2m)!}(q - p)\,g^{(2m)}(\xi)
   \end{aligned}
   $$
   인 $\xi \in [p, q]$가 있다. 왼쪽은 $p \le j \le q$인 정수 $j$에서의 값 $g(j)$를 모두 더한 수이다.
:::

:::english
Let $N, m \ge 1$, $h = (b - a)/N$, and let $f : [a, b] \to \mathbb{R}$ be $2m$ times continuously differentiable. Put $u_x = (x - a)/h$ and $\kappa_m(x) = \operatorname{Ber}_{2m}(0) - \operatorname{Ber}_{2m}(u_x - \lfloor u_x \rfloor)$.

1. (**Euler–Maclaurin formula**) $\kappa_m$ is continuous, and $\operatorname{Trap}_N(f) = \int_a^b f + \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!}h^{2k}(f^{(2k-1)}(b) - f^{(2k-1)}(a)) + R_m$ with $R_m = \frac{h^{2m}}{(2m)!}\int_a^b \kappa_m f^{(2m)}$.
2. (Remainder) $R_m = \frac{\operatorname{Ber}_{2m}(0)}{(2m)!}h^{2m}(b - a)f^{(2m)}(\xi)$ for some $\xi \in [a, b]$. If $|f^{(2m)}| \le K$, then $|R_m| \le 4(b - a)K(h/2\pi)^{2m}$.
3. For $m = 1$ this reads $\operatorname{Trap}_N(f) = \int_a^b f + \frac{(b-a)h^2}{12}f''(\xi)$, the error formula of the trapezoidal rule. For $m = 2$ it reads $\operatorname{Trap}_N(f) = \int_a^b f + \frac{h^2}{12}(f'(b) - f'(a)) - \frac{(b-a)h^4}{720}f^{(4)}(\xi)$.
4. If $p < q$ are integers and $g : [p, q] \to \mathbb{R}$ is $2m$ times continuously differentiable, then for some $\xi \in [p, q]$, $\sum_{j=p}^{q} g(j) = \int_p^q g + \frac{g(p) + g(q)}{2} + \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!}(g^{(2k-1)}(q) - g^{(2k-1)}(p)) + \frac{\operatorname{Ber}_{2m}(0)}{(2m)!}(q - p)g^{(2m)}(\xi)$.
:::

## 직관

사다리꼴 공식의 오차는 $h^2$에 도함수의 값을 곱한 것이었습니다. 이 정리는 그 오차를 $h^2$, $h^4$, $h^6$, …에 수를 곱한 항들과 나머지항으로 나누어 적습니다. 곱하는 수는 $h$와 상관없이 **두 끝점에서의 도함수**만으로 정해집니다.

칸마다 부분적분을 하면 칸의 양 끝에서 도함수의 값이 나옵니다. 이웃한 두 칸이 만나는 점에서는 앞 칸이 준 값과 뒤 칸이 준 값이 지워지고, 전체 구간의 두 끝점의 값만 남습니다. 지워지는 까닭은 $n \ge 2$에서 $\operatorname{Ber}_n(0) = \operatorname{Ber}_n(1)$이기 때문입니다.

홀수 거듭제곱 $h^3$, $h^5$이 나타나지 않는 것은 $\operatorname{Ber}_3(0) = \operatorname{Ber}_5(0) = \cdots = 0$에서 옵니다. 거듭제곱의 간격이 둘이라서, 칸의 수를 배로 늘린 두 값을 섞으면 가장 큰 항을 지울 수 있습니다.

## 증명

:::idea
먼저 $[0, 1]$에서 $\int_0^1 g = \int_0^1 \operatorname{Ber}_1' g$로 적고 부분적분을 되풀이합니다. 베르누이 다항함수의 도함수가 하나 앞의 것의 배수이므로 번호가 하나씩 올라갑니다. 그다음 칸마다 옮겨 더하고, $\kappa_m$의 부호가 한 가지라는 것으로 나머지항을 정리합니다.
:::

:::hint
$[0, 1]$에서 부분적분을 두 번 할 때마다 끝점의 항이 하나 남습니다. 홀수 번째 베르누이 다항함수가 끝점에서 주는 값은 무엇인가요?
:::

:::hint
마지막에 남는 끝점의 항 $g^{(2m-1)}(1) - g^{(2m-1)}(0)$은 $g^{(2m)}$의 적분입니다. 이것을 적분 속으로 넣으세요.
:::

:::proof
**한 칸의 등식.** $g : [0, 1] \to \mathbb{R}$가 $2m$번 연속미분가능하다고 하자. $1 \le r \le m$인 모든 정수 $r$에서
$$
\begin{aligned}
&\frac{g(0) + g(1)}{2} - \int_0^1 g \\
&\quad = \sum_{k=1}^{r} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!} \\
&\qquad\quad \cdot \bigl(g^{(2k-1)}(1) - g^{(2k-1)}(0)\bigr) \\
&\qquad - \frac{1}{(2r)!}\int_0^1 \operatorname{Ber}_{2r}\,g^{(2r)}
\end{aligned}
$$
임을 $r$에 대한 귀납으로 보인다. 이 식을 (가)라 하자. 아래에서 부분적분은 모두 [[integration-by-parts|부분적분]]의 (1)이고, 쓰는 함수 $\operatorname{Ber}_n$과 $g^{(n)}$($0 \le n \le 2m - 1$)은 연속미분가능하다. 끝점에서의 값은 베르누이 다항함수의 (1)–(3)에서 $\operatorname{Ber}_1(1) = \frac{1}{2} = -\operatorname{Ber}_1(0)$이고, 짝수 $n \ge 2$에서 $\operatorname{Ber}_n(1) = \operatorname{Ber}_n(0)$, 홀수 $n \ge 3$에서 $\operatorname{Ber}_n(1) = \operatorname{Ber}_n(0) = 0$이다.

$r = 1$일 때를 본다. $\operatorname{Ber}_1' = t^0$이므로
$$
\begin{aligned}
\int_0^1 g &= \int_0^1 \operatorname{Ber}_1'\,g \\
&= \frac{g(1) + g(0)}{2} - \int_0^1 \operatorname{Ber}_1\,g'
\end{aligned}
$$
이다. $\operatorname{Ber}_1 = \frac{1}{2}\operatorname{Ber}_2'$이므로
$$
\begin{aligned}
&\int_0^1 \operatorname{Ber}_1\,g' \\
&\quad = \frac{\operatorname{Ber}_2(0)}{2}\bigl(g'(1) - g'(0)\bigr) \\
&\qquad - \frac{1}{2}\int_0^1 \operatorname{Ber}_2\,g''
\end{aligned}
$$
이다. 둘을 합치면 $r = 1$인 (가)이다.

$1 \le r < m$이고 $r$에서 (가)가 성립한다고 하자. $\operatorname{Ber}_{2r} = \frac{1}{2r+1}\operatorname{Ber}_{2r+1}'$이고 $2r + 1 \ge 3$이므로 $\operatorname{Ber}_{2r+1}$은 두 끝점에서 $0$이다. 따라서
$$
\begin{aligned}
&\int_0^1 \operatorname{Ber}_{2r}\,g^{(2r)} \\
&\quad = -\frac{1}{2r + 1}\int_0^1 \operatorname{Ber}_{2r+1}\,g^{(2r+1)}
\end{aligned}
$$
이다. $\operatorname{Ber}_{2r+1} = \frac{1}{2r+2}\operatorname{Ber}_{2r+2}'$이고 $\operatorname{Ber}_{2r+2}(1) = \operatorname{Ber}_{2r+2}(0)$이므로
$$
\begin{aligned}
&\int_0^1 \operatorname{Ber}_{2r+1}\,g^{(2r+1)} \\
&\quad = \frac{\operatorname{Ber}_{2r+2}(0)}{2r + 2} \\
&\qquad\quad \cdot \bigl(g^{(2r+1)}(1) - g^{(2r+1)}(0)\bigr) \\
&\qquad - \frac{1}{2r + 2}\int_0^1 \operatorname{Ber}_{2r+2}\,g^{(2r+2)}
\end{aligned}
$$
이다. 두 등식을 이어 $-\frac{1}{(2r)!}$을 곱하면, $(2r)!\,(2r + 1)(2r + 2) = (2r + 2)!$이므로
$$
\begin{aligned}
&-\frac{1}{(2r)!}\int_0^1 \operatorname{Ber}_{2r}\,g^{(2r)} \\
&\quad = \frac{\operatorname{Ber}_{2r+2}(0)}{(2r + 2)!} \\
&\qquad\quad \cdot \bigl(g^{(2r+1)}(1) - g^{(2r+1)}(0)\bigr) \\
&\qquad - \frac{1}{(2r + 2)!}\int_0^1 \operatorname{Ber}_{2r+2}\,g^{(2r+2)}
\end{aligned}
$$
이다. 이것을 $r$에서의 (가)에 넣으면 $r + 1$에서의 (가)이다.

$r = m$인 (가)에서 합의 마지막 항은 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]의 (2)에 의해 $\frac{\operatorname{Ber}_{2m}(0)}{(2m)!}\int_0^1 g^{(2m)}$이다. 이것을 마지막 적분과 합치면
$$
\begin{aligned}
&\frac{g(0) + g(1)}{2} - \int_0^1 g \\
&\quad = \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!} \\
&\qquad\quad \cdot \bigl(g^{(2k-1)}(1) - g^{(2k-1)}(0)\bigr) \\
&\qquad + \frac{1}{(2m)!}\int_0^1 \bigl(\operatorname{Ber}_{2m}(0) \\
&\qquad\quad - \operatorname{Ber}_{2m}(s)\bigr)g^{(2m)}(s)\,ds
\end{aligned}
$$
이다. 이 식을 (나)라 하자.

**1의 증명.** $x_i = a + ih$($0 \le i \le N$)로 둔다. $1 \le i \le N$이고 $x \in [x_{i-1}, x_i]$이면 $s = (x - x_{i-1})/h$는 $[0, 1]$에 들고 $u_x = i - 1 + s$이다. $x < x_i$이면 $u_x - \lfloor u_x \rfloor = s$이고, $x = x_i$이면 $u_x - \lfloor u_x \rfloor = 0$, $s = 1$이다. $\operatorname{Ber}_{2m}(1) = \operatorname{Ber}_{2m}(0)$이므로 두 경우 모두
$$
\begin{aligned}
&\kappa_m(x) = \operatorname{Ber}_{2m}(0) \\
&\quad - \operatorname{Ber}_{2m}\Bigl(\frac{x - x_{i-1}}{h}\Bigr)
\end{aligned}
$$
이다. 이 식을 (다)라 하자. $\kappa_m$은 유한 개의 닫힌구간 $[x_{i-1}, x_i]$마다 다항함수의 제한이고 이웃한 두 구간의 공통 끝점에서 값이 맞으므로 연속함수이다.

$i$를 고정하고 $g(s) = f(x_{i-1} + hs)$로 $g : [0, 1] \to \mathbb{R}$를 정한다. 실함수의 고계 도함수의 규칙의 (5)와 연쇄법칙을 되풀이하면 $g$는 $2m$번 연속미분가능하고 $0 \le n \le 2m$에서 $g^{(n)}(s) = h^nf^{(n)}(x_{i-1} + hs)$이다. [[change-of-variables|치환적분]]의 (3)을 $x = x_{i-1} + hs$로 쓰면, $[x_{i-1}, x_i]$ 위의 연속함수 $\varphi$에 대하여 $h\int_0^1 \varphi(x_{i-1} + hs)\,ds = \int_{x_{i-1}}^{x_i} \varphi$이다. (나)에 $h$를 곱하고 이것과 (다)를 쓰면
$$
\begin{aligned}
&\frac{h}{2}\bigl(f(x_{i-1}) + f(x_i)\bigr) \\
&\qquad - \int_{x_{i-1}}^{x_i} f \\
&\quad = \sum_{k=1}^{m-1} \frac{\operatorname{Ber}_{2k}(0)}{(2k)!}h^{2k} \\
&\qquad \cdot \bigl(f^{(2k-1)}(x_i) - f^{(2k-1)}(x_{i-1})\bigr) \\
&\qquad + \frac{h^{2m}}{(2m)!}\int_{x_{i-1}}^{x_i} \kappa_m f^{(2m)}
\end{aligned}
$$
이다. 여기서 $h \cdot h^{2k-1} = h^{2k}$이고, 나머지항에서는 $h \cdot h^{2m}$ 가운데 $h$ 하나를 치환에 썼다. $1 \le i \le N$에서 더한다. 왼쪽의 합은 $\operatorname{Trap}_N(f) - \int_a^b f$이고([[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)), 도함수의 차의 합은 [[telescoping-sum|망원 합]]의 (1)에 의해 $f^{(2k-1)}(b) - f^{(2k-1)}(a)$이며, 적분의 합은 $\int_a^b \kappa_m f^{(2m)}$이다.

**2의 증명.** 먼저 $\int_a^b \kappa_m$을 구한다. (다)와 치환에 의해
$$
\begin{aligned}
\int_{x_{i-1}}^{x_i} \kappa_m &= h\int_0^1 \bigl(\operatorname{Ber}_{2m}(0) \\
&\qquad - \operatorname{Ber}_{2m}(s)\bigr)\,ds \\
&= h\operatorname{Ber}_{2m}(0)
\end{aligned}
$$
이다. $\int_0^1 \operatorname{Ber}_{2m} = 0$이기 때문이다. $N$개를 더하면 $\int_a^b \kappa_m = (b - a)\operatorname{Ber}_{2m}(0)$이다.

$\sigma = (-1)^{m+1}$로 두자. 베르누이 다항함수의 (5)에 의해 $0 < s < 1$에서 $\operatorname{Ber}_{2m}(s) - \operatorname{Ber}_{2m}(0)$의 부호는 $(-1)^m$의 부호이고 $\sigma\operatorname{Ber}_{2m}(0) = |\operatorname{Ber}_{2m}(0)| > 0$이다. (다)에 의해 $[a, b]$의 모든 $x$에서 $\sigma\kappa_m(x) \ge 0$이다. $\mu$와 $M$을 $[a, b]$에서의 $f^{(2m)}$의 최솟값과 최댓값이라 하면([[extreme-value-theorem|최대·최소 정리]]의 (2))
$$
\mu\,\sigma\kappa_m \le \sigma\kappa_m f^{(2m)} \le M\,\sigma\kappa_m
$$
이고, $A = \int_a^b \sigma\kappa_m = (b - a)|\operatorname{Ber}_{2m}(0)| > 0$이므로 적분하면
$$
\mu A \le \int_a^b \sigma\kappa_m f^{(2m)} \le MA
$$
이다. 가운데를 $A$로 나눈 수는 $\mu$ 이상 $M$ 이하이므로 [[intermediate-value-theorem|사잇값 정리]]의 (4)에 의해 $f^{(2m)}(\xi)$인 $\xi \in [a, b]$가 있다. 곧 $\int_a^b \sigma\kappa_m f^{(2m)} = Af^{(2m)}(\xi)$이고, $\sigma$를 곱하면 $\sigma A = (b - a)\operatorname{Ber}_{2m}(0)$이므로
$$
\begin{aligned}
&\int_a^b \kappa_m f^{(2m)} \\
&\quad = (b - a)\operatorname{Ber}_{2m}(0)f^{(2m)}(\xi)
\end{aligned}
$$
이다. 여기에 $\frac{h^{2m}}{(2m)!}$을 곱하면 첫째 식이다. 부등식은 베르누이 다항함수의 (5)의 $\frac{|\operatorname{Ber}_{2m}(0)|}{(2m)!} \le \frac{4}{(2\pi)^{2m}}$에서 나온다.

**3의 증명.** $\frac{\operatorname{Ber}_2(0)}{2!} = \frac{1}{12}$이고 $\frac{\operatorname{Ber}_4(0)}{4!} = -\frac{1}{30 \cdot 24} = -\frac{1}{720}$이다.

**4의 증명.** $a = p$, $b = q$, $N = q - p$로 두면 $h = 1$이고 나누는 점은 $p$, $p + 1$, …, $q$이다. $\operatorname{Trap}_N(g)$는 $p \le j \le q$에서의 $g(j)$의 합에서 $\frac{1}{2}\bigl(g(p) + g(q)\bigr)$를 뺀 것이므로 (1)과 (2)에서 바로 나온다.
:::

## 예시와 반례

:::example[네제곱 함수의 사다리꼴 공식]
$[0, 1]$에서 $f(x) = x^4$이면 $f^{(4)} = 24$는 상수이고 $f'(1) - f'(0) = 4$입니다. (3)의 $m = 2$인 식에서 $\operatorname{Trap}_N(f) = \frac{1}{5} + \frac{h^2}{3} - \frac{h^4}{30}$이고 이것은 정확한 등식입니다. $N = 1$이면 $\frac{1}{5} + \frac{1}{3} - \frac{1}{30} = \frac{1}{2}$로, $\frac{1}{2}(0 + 1)$과 같습니다.
:::

:::example[끝점의 도함수로 고친 사다리꼴 공식]
$[1, 2]$에서 $f(x) = 1/x$이고 $N = 2$이면 $\operatorname{Trap}_2(f) = \frac{17}{24} = 0.70833\ldots$입니다. $f'(2) - f'(1) = \frac{3}{4}$이므로 $\frac{h^2}{12} \cdot \frac{3}{4} = \frac{1}{64}$을 빼면 $\frac{133}{192} = 0.69270\ldots$입니다. $\int_1^2 f = \ln 2 = 0.69314\ldots$와의 차는 $0.0005$보다 작습니다. (3)이 준 상계는 $|f^{(4)}| \le 24$로 $\frac{24}{720 \cdot 16} = \frac{1}{480}$입니다. 값을 더 셈하지 않고 두 끝점의 도함수만 더 썼습니다.
:::

:::counterexample[항의 개수를 끝없이 늘리기]
$h$를 고정하고 $m$을 크게 해도 나머지항이 $0$으로 가지 않는 함수가 있습니다. $[1, 2]$에서 $f(x) = 1/x$이면 $f^{(2k-1)}(x) = -(2k - 1)!\,x^{-2k}$이므로 $f^{(2k-1)}(2) - f^{(2k-1)}(1) = (2k - 1)!\,(1 - 4^{-k})$이고, 베르누이 다항함수의 (5)와 $\zeta(2k) \ge 1$에 의해 (1)의 $k$번째 항의 절댓값은 $\frac{3}{2}(2k - 1)!\,\bigl(\frac{h}{2\pi}\bigr)^{2k}$ 이상입니다. 모든 양수 $c$에서 $(2k - 1)!\,c^{2k}$은 $k$가 커질 때 유계가 아닙니다. 이 항은 $R_k - R_{k+1}$이므로 $R_m$은 $0$으로 수렴하지 않습니다. 공식은 $m$을 정해 두고 $h$를 작게 할 때 쓰는 것입니다.
:::

:::counterexample[도함수가 끊어지는 함수]
$[0, 1]$에서 $f(x) = \bigl|x - \frac{1}{2}\bigr|$이고 $N$이 홀수이면, $\frac{1}{2}$은 가운데 칸의 가운데 점입니다. 나머지 칸에서 $f$는 일차함수이므로 오차가 없고, 가운데 칸에서만 $\frac{h^2}{2} - \frac{h^2}{4} = \frac{h^2}{4}$만큼 큽니다. 두 끝점에서의 도함수로 셈한 $\frac{h^2}{12}\bigl(1 - (-1)\bigr) = \frac{h^2}{6}$을 빼도 $h^2$에 비례하는 오차가 남습니다. $f$가 $\frac{1}{2}$에서 미분가능하지 않아 (3)의 가정이 깨졌습니다.
:::

## 확인 질문

:::check[두 끝점에서 홀수 계 도함수의 값이 모두 같으면 사다리꼴 공식의 오차는 어떻게 되는가?]
$1 \le k \le m - 1$에서 $f^{(2k-1)}(b) = f^{(2k-1)}(a)$이면 (1)의 가운데 합이 $0$이므로 $\operatorname{Trap}_N(f) - \int_a^b f = R_m$입니다. (2)에 의해 오차의 절댓값은 $4(b - a)K\bigl(\frac{h}{2\pi}\bigr)^{2m}$ 이하입니다. $b - a$가 주기인 매끄러운 주기함수가 그런 경우입니다.
:::

:::check[삼차함수에서는 두 끝점의 도함수로 고친 값이 정확한가?]
정확합니다. 차수가 $3$ 이하이면 $f^{(4)} = 0$이므로 (3)의 둘째 식에서 $\operatorname{Trap}_N(f) - \frac{h^2}{12}\bigl(f'(b) - f'(a)\bigr) = \int_a^b f$입니다. $f(x) = x^3$, $[0, 1]$, $N = 1$이면 $\frac{1}{2} - \frac{3}{12} = \frac{1}{4}$입니다.
:::
