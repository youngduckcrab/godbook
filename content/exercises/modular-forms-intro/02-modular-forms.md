---
written_by: Claude
status: reviewed
sources:
  - ref: stein-modular-forms
    loc: "1.6절 Exercise 1.3 의 (b), p.11 (무게가 있는 함수의 역수를 생각하는 것)"
added: 2026-12-23
---

:::exercise[q/(1 + q²) 의 q-전개]
$q = \exp(2\pi i z)$로 두고, $z \in \mathfrak{H}$에서의 값이 $f(z) = \frac{q}{1 + q^2}$인 함수 $f : \mathfrak{H} \to \mathbb{C}$를 생각한다.

1. $f$가 $q$-전개를 가짐을 보이고, 계수와 $\operatorname{ord}_\infty(f)$를 구하여라. $\mathbf{D}f$의 $q^5$의 계수도 구하여라.
2. $\operatorname{Im} z \ge \frac{1}{4}$이면 $|f(z)| \le 2\exp(-2\pi \operatorname{Im} z)$임을 보여라.
3. $f$가 어느 정수 $k$에서도 무게 $k$인 모듈러 형식이 아님을 보여라.
:::

:::solution
1. $z \in \mathfrak{H}$이면 $|q| < 1$이므로 $1 + q^2 \ne 0$이다. $q$와 $1 + q^2$은 $q$-전개를 갖고 $\infty$에서의 차수가 각각 $1$, $0$이다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (6)에 의해 $f$는 $q$-전개를 갖고 $\operatorname{ord}_\infty(f) = 1 - 0 = 1$이다.

   $f$의 계수를 $(a_n)_{n \ge 0}$이라 하자. $(1 + q^2)f = q$의 양변의 계수를 같은 항목의 (1)의 (ii)로 견주면
   $$
   \begin{aligned}
   a_0 &= 0, \quad a_1 = 1, \\
   a_n + a_{n-2} &= 0 \quad (n \ge 2)
   \end{aligned}
   $$
   이다. 따라서 $n$이 짝수이면 $a_n = 0$이고, $0$ 이상인 정수 $m$에서 $a_{2m+1} = (-1)^m$이다. 곧
   $$
   f(z) = q - q^3 + q^5 - q^7 + \cdots
   $$
   이다. 같은 항목의 (2)의 (ii)에 의해 $\mathbf{D}f$의 $q^5$의 계수는 $5a_5 = 5$이다.
2. $\operatorname{Im} z \ge \frac{1}{4}$이면 $|q|^2 = \exp(-4\pi \operatorname{Im} z) \le \exp(-\pi)$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에서 $\pi > 3$이고 [[real-power|양수의 실수 거듭제곱]]의 (8)에서 $e > 2$이므로 $\exp(-\pi) < \frac{1}{8}$이다. 그러므로 $|1 + q^2| \ge 1 - |q|^2 \ge \frac{1}{2}$이고
   $$
   |f(z)| \le 2|q| = 2\exp(-2\pi \operatorname{Im} z)
   $$
   이다.
3. $f \in \mathbf{M}_k$인 정수 $k$가 있다고 하자. $t$가 $1$ 이상인 실수이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (3)과 2번에 의해
   $$
   \begin{aligned}
   |f(i/t)| &= t^k\,|f(it)| \\
   &\le 2t^k \exp(-2\pi t)
   \end{aligned}
   $$
   이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)에 의해 $t$를 크게 하면 오른쪽은 $0$으로 수렴한다. 한편 $x = \exp(-2\pi/t)$로 두면 $f(i/t) = \frac{x}{1 + x^2}$이고, $t$를 크게 하면 $x$는 $1$로 수렴하므로 이 값은 $\frac{1}{2}$로 수렴한다. 모순이다.

(M1)과 (M3), 그리고 (M2)의 첫 등식은 모두 성립한다. 성립하지 않는 것은 $-1/z$에 대한 등식이다.
:::

:::exercise[i 에서의 값으로 정해지는 다른 점의 값]
$k$가 정수이고 $f \in \mathbf{M}_k$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   f\Bigl(\frac{2 + i}{5}\Bigr) &= (1 + 2i)^k f(i), \\
   f\Bigl(\frac{-2 + i}{5}\Bigr) &= (2 + i)^k f(i)
   \end{aligned}
   $$
2. $k = 4$일 때 두 값을 $f(i)$의 상수배로 적고, 두 값의 절댓값이 같음을 확인하여라.
3. $k = 6$일 때 두 값을 구하여라.
:::

:::solution
1. $\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} \cdot i = \frac{i}{1 + 2i} = \frac{2 + i}{5}$이고 $\begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix} \cdot i = \frac{-1}{2 + i} = \frac{-2 + i}{5}$이다. 두 행렬은 $SL_2(\mathbb{Z})$의 원소이고, 아랫줄이 $(c, d)$일 때 $ci + d$는 각각 $1 + 2i$와 $2 + i$이다. [[modular-form|모듈러 형식과 첨점 형식]]의 (1)을 쓰면 된다.
2. $(1 + 2i)^2 = -3 + 4i$, $(2 + i)^2 = 3 + 4i$이므로
   $$
   \begin{aligned}
   (1 + 2i)^4 &= (-3 + 4i)^2 \\
   &= -7 - 24i, \\
   (2 + i)^4 &= (3 + 4i)^2 \\
   &= -7 + 24i
   \end{aligned}
   $$
   이다. 따라서 두 값은 차례로 $(-7 - 24i)f(i)$와 $(-7 + 24i)f(i)$이고, $7^2 + 24^2 = 25^2$이므로 절댓값은 둘 다 $25\,|f(i)|$이다.
3. (M2)의 둘째 등식에 $z = i$를 넣으면 $-1/i = i$이므로 $f(i) = i^6 f(i) = -f(i)$이고 $f(i) = 0$이다. 1번에 의해 두 값은 모두 $0$이다.

$\frac{2 + i}{5}$는 $i$보다 실수축에 다섯 배 가깝고, 무게 $4$이면 그 점에서 $|f|$는 $25$배이다.
:::

:::exercise[계수를 모두 켤레로 바꾼 모듈러 형식]
$k$가 정수이고 $f \in \mathbf{M}_k$의 계수가 $(a_n)_{n \ge 0}$이라 하자. $z \in \mathfrak{H}$에서의 값이
$$
f^\sharp(z) = \overline{f(-\overline{z})}
$$
인 함수를 $f^\sharp : \mathfrak{H} \to \mathbb{C}$라 하자.

1. $f^\sharp$이 $q$-전개를 갖고 그 $n$번째 계수가 $\overline{a_n}$임을 보여라.
2. $f^\sharp \in \mathbf{M}_k$임을 보여라.
3. $f = g + ih$이고 $g$, $h$의 계수가 모두 실수인 $g$, $h \in \mathbf{M}_k$가 있음을 보여라.
:::

:::solution
[[upper-half-plane|상반평면]]의 (3)에 의해 $z \in \mathfrak{H}$이면 $-\overline{z} \in \mathfrak{H}$이므로 $f^\sharp$이 정해진다.

1. $q = \exp(2\pi i z)$라 하자. $2\pi i(-\overline{z})$의 켤레는 $-2\pi i \cdot (-z) = 2\pi i z$이므로, [[complex-exponential-function|복소 지수함수]]의 (4)에 의해 $\exp\bigl(2\pi i(-\overline{z})\bigr) = \overline{q}$이다. 따라서 [[complex-series|복소 급수]]의 (6)에 의해
   $$
   f^\sharp(z) = \overline{\sum_{n=0}^{\infty} a_n \overline{q}^{\,n}} = \sum_{n=0}^{\infty} \overline{a_n}\,q^n
   $$
   이고 오른쪽 급수는 모든 $z \in \mathfrak{H}$에서 수렴한다. [[q-expansion|주기함수의 q-전개]]의 (1)에 의해 $0 < |q| < 1$인 모든 $q$에서 수렴하는 것이므로, 같은 항목의 (5)에 의해 $f^\sharp$은 $q$-전개를 갖고 그 계수는 $(\overline{a_n})_{n \ge 0}$이다.
2. 1번에 의해 $f^\sharp$은 정칙함수이고 $f^\sharp(z + 1) = f^\sharp(z)$이며 $\infty$에서 유계이다. 남은 것은 (M2)의 둘째 등식이다. $k$가 홀수이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (2)에 의해 $f$가 영함수이고 $f^\sharp$도 영함수이다. $k$가 짝수라 하자. $w = -\overline{z}$로 두면 $-\overline{(-1/z)} = \frac{1}{\overline{z}} = -\frac{1}{w}$이므로
   $$
   \begin{aligned}
   f^\sharp(-1/z) &= \overline{f(-1/w)} \\
   &= \overline{w^k f(w)} \\
   &= (-z)^k f^\sharp(z) \\
   &= z^k f^\sharp(z)
   \end{aligned}
   $$
   이다.
3. $g = \frac{1}{2}(f + f^\sharp)$, $h = \frac{1}{2i}(f - f^\sharp)$로 두자. [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)에 의해 $g$, $h \in \mathbf{M}_k$이고 $f = g + ih$이다. $g$와 $h$의 $n$번째 계수는
   $$
   \begin{aligned}
   \frac{a_n + \overline{a_n}}{2} &= \operatorname{Re} a_n, \\
   \frac{a_n - \overline{a_n}}{2i} &= \operatorname{Im} a_n
   \end{aligned}
   $$
   이다.
:::

:::exercise[무게가 k 와 −k 인 두 모듈러 형식]
$k$를 정수라 하자.

1. $f \in \mathbf{M}_k$와 $g \in \mathbf{M}_{-k}$가 둘 다 영함수가 아니라 하자. $fg$가 $0$이 아닌 상수함수임을 보이고, 이로부터 $f$의 모든 값이 $0$이 아니고 $f(\infty) \ne 0$임을 보여라.
2. $f \in \mathbf{M}_k$의 모든 값이 $0$이 아니고 $f(\infty) \ne 0$이면 $\frac{1}{f} \in \mathbf{M}_{-k}$임을 보여라.
3. $\mathbf{S}_k$에 영함수가 아닌 원소가 있으면 $\mathbf{M}_{-k} = \{0\}$임을 보여라.
:::

:::solution
1. [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)에 의해 $fg \in \mathbf{M}_0$이고 $fg$는 영함수가 아니다. [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (2)에 의해 $fg$는 값이 $c$인 상수함수이고 $c \ne 0$이다. 모든 $z \in \mathfrak{H}$에서 $f(z)g(z) = c \ne 0$이므로 $f(z) \ne 0$이다. 또 $f(\infty)g(\infty) = (fg)(\infty) = c$이므로 $f(\infty) \ne 0$이다.
2. 값이 $1$인 상수함수는 [[modular-form|모듈러 형식과 첨점 형식]]의 (5)에 의해 $\mathbf{M}_0$의 원소이고 $\infty$에서의 차수가 $0$이다. $f(\infty) \ne 0$이므로 $\operatorname{ord}_\infty(f) = 0$이다. "모듈러 형식의 공간과 곱"의 (4)의 (i)에 의해 $\frac{1}{f} \in \mathbf{M}_{0-k} = \mathbf{M}_{-k}$이다.
3. $f \in \mathbf{S}_k$가 영함수가 아니라 하자. $f(\infty) = 0$이므로, 1번에 의해 $\mathbf{M}_{-k}$에 영함수가 아닌 원소가 있을 수 없다.

3번은 $k = 0$에서도 참이다. $\mathbf{S}_0$에는 영함수가 아닌 원소가 없으므로 가정이 성립하지 않을 뿐이다.
:::

:::exercise[Df 를 f 로 나눈 값의 극한]
$k$가 정수이고 $f \in \mathbf{M}_k$가 영함수가 아니며 $m = \operatorname{ord}_\infty(f)$라 하자.

1. $q$-전개를 갖고 $F(\infty) \ne 0$인 함수 $F$가 있어, $f(z) \ne 0$인 모든 $z \in \mathfrak{H}$에서
   $$
   \frac{(\mathbf{D}f)(z)}{f(z)} = m + \frac{(\mathbf{D}F)(z)}{F(z)}
   $$
   임을 보여라.
2. 모든 양의 실수 $\varepsilon$에 대하여 실수 $Y$가 있어, $\operatorname{Im} z \ge Y$인 모든 $z$에서 $f(z) \ne 0$이고
   $$
   \Bigl|\frac{(\mathbf{D}f)(z)}{f(z)} - m\Bigr| < \varepsilon
   $$
   임을 보여라.
:::

:::solution
1. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (5)의 (i)과 (4)에 의해, $q$-전개를 갖는 함수 $F$가 있어 모든 $z$에서 $f(z) = q^m F(z)$이다. $F$의 상수항은 $f$의 $m$번째 계수이므로 $F(\infty) \ne 0$이다. 같은 항목의 (2)의 (ii)에 의해 값이 $q^m$인 함수에 $\mathbf{D}$를 취한 것은 $m\,q^m$이므로, (2)의 (i)의 곱의 법칙에 의해
   $$
   \begin{aligned}
   &(\mathbf{D}f)(z) \\
   &\quad = m\,q^m F(z) + q^m (\mathbf{D}F)(z) \\
   &\quad = m f(z) + q^m (\mathbf{D}F)(z)
   \end{aligned}
   $$
   이다. $f(z) \ne 0$이면 $F(z) \ne 0$이고, 양변을 $f(z) = q^m F(z)$로 나누면 된다.
2. $\alpha = F(\infty)$라 하자. $\alpha \ne 0$이고 (2)의 (ii)에 의해 $(\mathbf{D}F)(\infty) = 0$이다. [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)을 $F$와 $\mathbf{D}F$에 쓰면 실수 $Y$가 있어 $\operatorname{Im} z \ge Y$인 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{gathered}
   |F(z) - \alpha| < \frac{|\alpha|}{2}, \\
   |(\mathbf{D}F)(z)| < \frac{\varepsilon |\alpha|}{2}
   \end{gathered}
   $$
   이다. 두 어림이 주는 실수 가운데 큰 것을 $Y$로 잡으면 된다. 그러면 $|F(z)| > \frac{|\alpha|}{2}$이므로 $f(z) \ne 0$이고, 1번에 의해
   $$
   \begin{aligned}
   \Bigl|\frac{(\mathbf{D}f)(z)}{f(z)} - m\Bigr| &= \frac{|(\mathbf{D}F)(z)|}{|F(z)|} \\
   &< \varepsilon
   \end{aligned}
   $$
   이다.

$\infty$에서의 차수를 계수를 보지 않고 함수의 값과 도함수만으로 읽어 낸 것이다. 풀이는 변환식을 쓰지 않았으므로, $q$-전개를 갖고 영함수가 아닌 함수에서 모두 성립한다.
:::

:::exercise[i 에서의 도함수의 값]
$k$가 정수이고 $f \in \mathbf{M}_k$라 하자.

1. $k$가 $4$의 배수이면
   $$
   \begin{aligned}
   f'(i) &= \frac{ik}{2}\,f(i), \\
   (\mathbf{D}f)(i) &= \frac{k}{4\pi}\,f(i)
   \end{aligned}
   $$
   임을 보여라.
2. $f$, $g \in \mathbf{M}_k$이면 $k$가 무엇이든 $f'(i)\,g(i) = f(i)\,g'(i)$임을 보여라.
:::

:::solution
1. $k = 0$이면 $f$는 상수함수이므로 양변이 모두 $0$이다. $k \ne 0$이라 하자. (M2)의 등식 $f(-1/z) = z^k f(z)$의 양변을 미분한다. [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (6)에 의해 $-1/z$의 미분계수는 $\frac{1}{z^2}$이므로, [[complex-derivative-rules|복소 미분의 법칙]]의 (5), (4), (2)에 의해 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   &\frac{1}{z^2}\,f'(-1/z) \\
   &\quad = k z^{k-1} f(z) + z^k f'(z)
   \end{aligned}
   $$
   이다. $z = i$를 넣으면 $-1/i = i$, $i^2 = -1$이고, $4 \mid k$이므로 $i^k = 1$, $i^{k-1} = -i$이다. 따라서
   $$
   -f'(i) = -ik\,f(i) + f'(i)
   $$
   이고 $f'(i) = \frac{ik}{2}f(i)$이다. 이것을 $2\pi i$로 나누면 둘째 등식이다.
2. $k$가 $4$의 배수이면 1번에 의해 양변이 모두 $\frac{ik}{2}f(i)g(i)$이다. $4$의 배수가 아니면 $i^k \ne 1$이고, (M2)에 $z = i$를 넣은 $f(i) = i^k f(i)$에서 $f(i) = 0$이다. $g(i) = 0$도 마찬가지이므로 양변이 모두 $0$이다.

$f(i) \ne 0$이면 $\frac{(\mathbf{D}f)(i)}{f(i)}$는 $f$와 관계없이 무게로만 정해진다.
:::

:::exercise[상반평면 전체에서 유계인 모듈러 형식]
$k$가 자연수이고 $f \in \mathbf{M}_k$라 하자.

1. $z \in \mathfrak{H}$이고 $n$이 자연수이면
   $$
   \Bigl|f\Bigl(\frac{-1}{z + n}\Bigr)\Bigr| = |z + n|^k\,|f(z)|
   $$
   임을 보여라.
2. $f$가 영함수가 아니면, $f$가 $\mathfrak{H}$ 전체에서는 유계가 아님을 보여라. 곧 모든 $z \in \mathfrak{H}$에서 $|f(z)| \le M$인 실수 $M$이 없음을 보여라.
3. $k = 0$이면 2번이 성립하지 않음을 보여라.
:::

:::solution
1. $-\frac{1}{z + n} = ST^n \cdot z$이고 $ST^n = \begin{pmatrix} 0 & -1 \\ 1 & n \end{pmatrix}$의 아랫줄은 $(1, n)$이다. [[modular-form|모듈러 형식과 첨점 형식]]의 (1)에 의해 $f\bigl(\frac{-1}{z + n}\bigr) = (z + n)^k f(z)$이고, 절댓값을 취하면 된다.
2. 그런 $M$이 있다고 하자. $f$가 영함수가 아니므로 $f(z) \ne 0$인 $z \in \mathfrak{H}$가 있다. $n > |z|$인 자연수 $n$에서 $|z + n| \ge n - |z|$이므로 1번에 의해
   $$
   (n - |z|)^k\,|f(z)| \le M
   $$
   이다. $k \ge 1$이므로 $n \ge |z| + 1$이면 $(n - |z|)^k \ge n - |z|$이고, 따라서
   $$
   n \le |z| + \frac{M}{|f(z)|}
   $$
   이다. 이것이 $|z| + 1$ 이상인 모든 자연수 $n$에서 성립할 수는 없으므로 모순이다.
3. 값이 $1$인 상수함수는 $\mathbf{M}_0$의 원소이고 영함수가 아니며 유계이다.

(M3)의 "$\infty$에서 유계"는 허수부가 큰 곳에서만 묻는 조건이다. 이것을 "$\mathfrak{H}$ 전체에서 유계"로 바꾸면 무게가 자연수인 곳에는 영함수만 남는다. $c$가 양의 실수일 때 $\operatorname{Im} z \ge c$인 곳에서는 [[q-expansion|주기함수의 q-전개]]의 (6)의 (i)에 의해 $f$가 언제나 유계이므로, 값이 커지는 것은 실수축 가까이에서이다.
:::
