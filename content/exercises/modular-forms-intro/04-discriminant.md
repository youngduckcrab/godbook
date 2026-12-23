---
written_by: Claude
status: reviewed
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.4절 Fourier Expansions, Exercise 3.15 의 4, p.18; 3.6절 The Ramanujan Delta Function, Exercise 3.26 의 5, p.22 (E₂ 의 값으로 급수의 합을 얻는 것)"
  - ref: rose-introduction-modular-forms
    loc: "1.6절 Exercises, 6, p.21 (E₂ 에서 허수부의 역수의 상수배를 뺀 함수의 변환)"
added: 2026-12-23
---

:::exercise[두 점에서의 E₂ 의 값]
$\rho = \exp(2\pi i/3)$이라 하자.

1. $\mathbf{E}_2\bigl(\frac{2 + i}{5}\bigr)$의 값을 구하여라.
2. $\frac{-1}{\rho + 2} = -\frac{1}{2} + \frac{\sqrt{3}}{6}\,i$임을 보이고, 이 점에서의 $\mathbf{E}_2$의 값을 구하여라.
:::

:::solution
[[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (3)과 (4)를 쓴다.

1. $\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} \cdot i = \frac{i}{1 + 2i} = \frac{2 + i}{5}$이고 아랫줄은 $(2, 1)$이다. $\mathbf{E}_2(i) = \frac{3}{\pi}$이므로
   $$
   \begin{aligned}
   &\mathbf{E}_2\Bigl(\frac{2 + i}{5}\Bigr) \\
   &\quad = (1 + 2i)^2 \cdot \frac{3}{\pi} + \frac{24(1 + 2i)}{2\pi i} \\
   &\quad = \frac{-9 + 12i}{\pi} + \frac{24 - 12i}{\pi} \\
   &\quad = \frac{15}{\pi}
   \end{aligned}
   $$
   이다. $\frac{1 + 2i}{i} = 2 - i$를 썼다.
2. $\rho + 2 = \frac{3 + \sqrt{3}\,i}{2}$이고 $|\rho + 2|^2 = 3$이므로 $\frac{-1}{\rho + 2} = -\frac{3 - \sqrt{3}\,i}{6}$이다. 이 점은 $\begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix} \cdot \rho$이고 아랫줄은 $(1, 2)$이다. $\rho^2 = -\rho - 1$이므로
   $$
   \begin{aligned}
   (\rho + 2)^2 &= 3(\rho + 1) \\
   &= \frac{3 + 3\sqrt{3}\,i}{2}
   \end{aligned}
   $$
   이다. $\mathbf{E}_2(\rho) = \frac{2\sqrt{3}}{\pi}$이므로 구하는 값은
   $$
   \begin{aligned}
   &\frac{3 + 3\sqrt{3}\,i}{2} \cdot \frac{2\sqrt{3}}{\pi} \\
   &\qquad + \frac{12}{2\pi i} \cdot \frac{3 + \sqrt{3}\,i}{2} \\
   &\quad = \frac{3\sqrt{3} + 9i}{\pi} + \frac{3\sqrt{3} - 9i}{\pi} \\
   &\quad = \frac{6\sqrt{3}}{\pi}
   \end{aligned}
   $$
   이다.
:::

:::exercise[i 와 ρ 에서의 E₂ 의 값이 주는 급수]
다음 두 등식을 보여라.
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \frac{n}{\exp(2\pi n) - 1} \\
&\quad = \frac{1}{24} - \frac{1}{8\pi}, \\
&\sum_{n=1}^{\infty} \frac{(-1)^n\,n}{\exp(\sqrt{3}\,\pi n) - (-1)^n} \\
&\quad = \frac{1}{24} - \frac{\sqrt{3}}{12\pi}
\end{aligned}
$$
:::

:::solution
[[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (1)에 의해 $z \in \mathfrak{H}$이고 $q = \exp(2\pi i z)$이면
$$
\sum_{n=1}^{\infty} \frac{n\,q^n}{1 - q^n} = \frac{1 - \mathbf{E}_2(z)}{24}
$$
이다. $z = i$이면 $q^n = \exp(-2\pi n)$이므로 $\frac{q^n}{1 - q^n} = \frac{1}{\exp(2\pi n) - 1}$이다. [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (4)에서 $\mathbf{E}_2(i) = \frac{3}{\pi}$이므로 오른쪽은 $\frac{1}{24} - \frac{1}{8\pi}$이다.

$z = \rho = -\frac{1}{2} + \frac{\sqrt{3}}{2}\,i$이면 $q = \exp(-\pi i)\exp(-\sqrt{3}\,\pi) = -\exp(-\sqrt{3}\,\pi)$이다. $q^n = (-1)^n\exp(-\sqrt{3}\,\pi n)$이고 분자와 분모에 $\exp(\sqrt{3}\,\pi n)$을 곱하면
$$
\frac{q^n}{1 - q^n} = \frac{(-1)^n}{\exp(\sqrt{3}\,\pi n) - (-1)^n}
$$
이다. 같은 (4)에서 $\mathbf{E}_2(\rho) = \frac{2\sqrt{3}}{\pi}$이므로 오른쪽은 $\frac{1}{24} - \frac{\sqrt{3}}{12\pi}$이다.
:::

:::exercise[τ 의 열세 번째 값]
[[ramanujan-tau-function|라마누잔 τ 함수]]의 점화식과 처음 열두 값으로 $\boldsymbol{\tau}(13)$을 구하여라.
:::

:::solution
라마누잔 τ 함수의 (2)에 $n = 13$을 넣으면
$$
\begin{aligned}
&12\,\boldsymbol{\tau}(13) \\
&\quad = -24 \sum_{m=1}^{12} \sigma_1(m)\,\boldsymbol{\tau}(13 - m)
\end{aligned}
$$
이다. 같은 항목의 (3)의 값으로 각 항을 셈하면 다음과 같다.

| $m$ | $\sigma_1(m) \cdot \boldsymbol{\tau}(13 - m)$ | 값 |
|---|---|---|
| $1$ | $1 \cdot (-370944)$ | $-370944$ |
| $2$ | $3 \cdot 534612$ | $1603836$ |
| $3$ | $4 \cdot (-115920)$ | $-463680$ |
| $4$ | $7 \cdot (-113643)$ | $-795501$ |
| $5$ | $6 \cdot 84480$ | $506880$ |
| $6$ | $12 \cdot (-16744)$ | $-200928$ |
| $7$ | $8 \cdot (-6048)$ | $-48384$ |
| $8$ | $15 \cdot 4830$ | $72450$ |
| $9$ | $13 \cdot (-1472)$ | $-19136$ |
| $10$ | $18 \cdot 252$ | $4536$ |
| $11$ | $12 \cdot (-24)$ | $-288$ |
| $12$ | $28 \cdot 1$ | $28$ |

값을 모두 더하면 $288869$이므로
$$
\boldsymbol{\tau}(13) = -2 \cdot 288869 = -577738
$$
이다.
:::

:::exercise[E₂ 에서 허수부의 역수를 빼서 만든 함수]
$z \in \mathfrak{H}$에서의 값이
$$
\varphi(z) = \mathbf{E}_2(z) - \frac{3}{\pi \operatorname{Im} z}
$$
인 함수 $\varphi : \mathfrak{H} \to \mathbb{C}$를 생각한다.

1. $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면 모든 $z \in \mathfrak{H}$에서 $\varphi(\gamma \cdot z) = (cz + d)^2 \varphi(z)$임을 보여라.
2. $w$가 $i$나 $\rho = \exp(2\pi i/3)$와 $SL_2(\mathbb{Z})$-동치이면 $\mathbf{E}_2(w) = \frac{3}{\pi \operatorname{Im} w}$임을 1번으로 보여라.
3. $\mathbf{E}_2\bigl(\frac{8 + i}{13}\bigr)$의 값을 구하여라.
:::

:::solution
1. $y = \operatorname{Im} z$라 하자. [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (2)에 의해 $\operatorname{Im}(\gamma \cdot z) = \frac{y}{|cz + d|^2}$이고 $|cz + d|^2 = (cz + d)(c\overline{z} + d)$이다. $c\overline{z} + d = (cz + d) - 2icy$이므로
   $$
   \begin{aligned}
   &\frac{3}{\pi \operatorname{Im}(\gamma \cdot z)} \\
   &\quad = \frac{3(cz + d)(c\overline{z} + d)}{\pi y} \\
   &\quad = \frac{3(cz + d)^2}{\pi y} - \frac{6ic(cz + d)}{\pi}
   \end{aligned}
   $$
   이다. 한편 $\frac{12}{2\pi i} = -\frac{6i}{\pi}$이므로 [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (3)은
   $$
   \begin{aligned}
   \mathbf{E}_2(\gamma \cdot z) &= (cz + d)^2\,\mathbf{E}_2(z) \\
   &\quad - \frac{6ic(cz + d)}{\pi}
   \end{aligned}
   $$
   이다. 두 식을 빼면 마지막 항이 지워지고 주장을 얻는다.
2. $\gamma = S$, $z = i$로 두면 $S \cdot i = i$이고 $(cz + d)^2 = i^2 = -1$이므로 $\varphi(i) = -\varphi(i)$, 곧 $\varphi(i) = 0$이다. $\gamma = ST$, $z = \rho$로 두면 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (4)의 (ii)에 의해 $ST \cdot \rho = \rho$이고, 아랫줄이 $(1, 1)$이므로 $(cz + d)^2 = (\rho + 1)^2 = \rho^4 = \rho$이다. $\varphi(\rho) = \rho\,\varphi(\rho)$이고 $\rho \ne 1$이므로 $\varphi(\rho) = 0$이다.

   $w = \gamma \cdot i$이거나 $w = \gamma \cdot \rho$이면 1번에 의해 $\varphi(w) = 0$이다. 이것이 주장이다.
3. $u = \frac{8 + i}{13}$이라 하면
   $$
   \begin{aligned}
   \begin{pmatrix} 3 & -2 \\ 2 & -1 \end{pmatrix} \cdot u &= \frac{3u - 2}{2u - 1} \\
   &= \frac{-2 + 3i}{3 + 2i} = i
   \end{aligned}
   $$
   이다. $u$는 $i$와 동치이고 $\operatorname{Im} u = \frac{1}{13}$이므로 2번에 의해 $\mathbf{E}_2(u) = \frac{39}{\pi}$이다.

$\varphi$는 무게 $2$의 등식을 모두 만족한다. 그러나 $\frac{1}{\operatorname{Im} z}$이 섞여 있어 모듈러 형식은 아니다. $\mathbf{E}_2$는 정칙이지만 변환식에 항이 남고, $\varphi$는 변환식이 깨끗하지만 정칙이 아니다. $\varphi$가 정칙이라면 $\mathbf{E}_2 - \varphi$, 곧 실숫값만 갖고 상수가 아닌 $\frac{3}{\pi \operatorname{Im} z}$이 정칙함수가 되기 때문이다.
:::

:::exercise[허수축에서 t⁶Δ(it) 가 가장 큰 곳]
양의 실수 $t$에서의 값이 $g(t) = t^6\,\mathbf{\Delta}(it)$인 함수 $g : (0, \infty) \to \mathbb{R}$를 생각한다.

1. 모든 양의 실수 $t$에서 $g(1/t) = g(t)$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   g'(t) &= 2t^5\,\mathbf{\Delta}(it) \\
   &\quad \cdot \bigl(3 - \pi t\,\mathbf{E}_2(it)\bigr)
   \end{aligned}
   $$
3. $t \ne 1$인 모든 양의 실수 $t$에서 $g(t) < g(1)$임을 보여라.
:::

:::solution
[[modular-discriminant|모듈러 판별식]]의 (4)에 의해 $\mathbf{\Delta}(it)$는 양의 실수이다.

1. [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (3)에 의해
   $$
   \begin{aligned}
   g(1/t) &= t^{-6}\,\mathbf{\Delta}(i/t) \\
   &= t^{-6}\,t^{12}\,\mathbf{\Delta}(it) = g(t)
   \end{aligned}
   $$
   이다.
2. "모듈러 판별식"의 (3)과 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해, $t$에서의 값이 $\mathbf{\Delta}(it)$인 함수는 미분가능하고 그 미분계수는
   $$
   \begin{aligned}
   i\,\mathbf{\Delta}'(it) &= i \cdot 2\pi i\,\mathbf{E}_2(it)\,\mathbf{\Delta}(it) \\
   &= -2\pi\,\mathbf{E}_2(it)\,\mathbf{\Delta}(it)
   \end{aligned}
   $$
   이다. [[weight-two-eisenstein-series|무게 2 의 아이젠슈타인 급수]]의 (4)에 의해 이 값은 실수이다. 곱의 법칙으로
   $$
   \begin{aligned}
   g'(t) &= 6t^5\,\mathbf{\Delta}(it) \\
   &\quad - 2\pi t^6\,\mathbf{E}_2(it)\,\mathbf{\Delta}(it)
   \end{aligned}
   $$
   이고, 묶으면 주장이 된다.
3. $t > 1$이라 하자. 모든 자연수 $n$에서 $\exp(-2\pi nt) < \exp(-2\pi n)$이므로
   $$
   \begin{aligned}
   &\mathbf{E}_2(it) \\
   &\ = 1 - 24 \sum_{n=1}^{\infty} \sigma_1(n) \\
   &\qquad\qquad \cdot \exp(-2\pi nt) \\
   &\ > \mathbf{E}_2(i) = \frac{3}{\pi}
   \end{aligned}
   $$
   이다. 마지막 등호는 [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (4)이다. 따라서 $\pi t\,\mathbf{E}_2(it) > 3t > 3$이고, 2번에 의해 $g'(t) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g$는 $(1, \infty)$에서 순감소이다.

   $t > 1$이고 $s_0 = \frac{1 + t}{2}$이라 하자. $1 < s < s_0$이면 $g(s) > g(s_0)$이고, $g$는 연속이므로 $s$를 $1$로 보내어 $g(1) \ge g(s_0)$을 얻는다. $s_0 < t$이므로 $g(s_0) > g(t)$이다. 따라서 $g(t) < g(1)$이다. $0 < t < 1$이면 $\frac{1}{t} > 1$이므로 1번에 의해 $g(t) = g(1/t) < g(1)$이다.

1번의 대칭만으로는 $g'(1) = 0$이라는 것밖에 나오지 않는다. $1$에서 실제로 가장 크다는 것은 $\mathbf{E}_2(it)$가 $t$에 대해 커진다는 데에서 나온다.
:::

:::exercise[모듈러 형식에 E₂ 를 곱한 함수]
$k$가 정수이고 $f \in \mathbf{M}_k$라 하자.

1. $f$가 영함수가 아니면 $\mathbf{E}_2 f \notin \mathbf{M}_{k+2}$임을 보여라.
2. $\mathbf{D}\mathbf{\Delta} \notin \mathbf{M}_{14}$임을 보여라.
3. $\mathbf{D}\mathbf{\Delta}$가 (M1), (M3)과 (M2)의 첫 등식을 만족함을 보이고, $\operatorname{ord}_\infty(\mathbf{D}\mathbf{\Delta})$를 구하여라.
:::

:::solution
1. $h = \mathbf{E}_2 f$로 두자. [[transformation-of-weight-two-eisenstein-series|E₂ 의 변환식]]의 (1)과 $f(-1/z) = z^k f(z)$에 의해 모든 $z \in \mathfrak{H}$에서
   $$
   \begin{aligned}
   &h(-1/z) \\
   &\quad = \Bigl(z^2\,\mathbf{E}_2(z) + \frac{12z}{2\pi i}\Bigr) z^k f(z) \\
   &\quad = z^{k+2} h(z) + \frac{6z^{k+1}}{\pi i}\,f(z)
   \end{aligned}
   $$
   이다. $h \in \mathbf{M}_{k+2}$라면 모든 $z$에서 $\frac{6z^{k+1}}{\pi i}f(z) = 0$이고 $z \ne 0$이므로 $f$가 영함수이다. 이것은 가정과 어긋난다.
2. [[modular-discriminant|모듈러 판별식]]의 (3)에 의해 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$이다. [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)에 의해 $\mathbf{\Delta} \in \mathbf{M}_{12}$이고 $\mathbf{\Delta}$는 영함수가 아니므로, 1번에 $k = 12$를 넣으면 된다.
3. $\mathbf{\Delta}$는 $q$-전개를 가지므로 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (ii)에 의해 $\mathbf{D}\mathbf{\Delta}$도 $q$-전개를 갖는다. 곧 정칙이고 주기가 $1$이며 $\infty$에서 유계이다. 그 $n$번째 계수는 $\mathbf{\Delta}$의 $n$번째 계수의 $n$배이고, "모듈러 판별식"의 (2)에 의해 $\mathbf{\Delta}$의 상수항은 $0$, $q$의 계수는 $1$이므로 $\operatorname{ord}_\infty(\mathbf{D}\mathbf{\Delta}) = 1$이다.

모듈러 형식의 도함수는 이렇게 $S$의 등식에서만 어긋난다. $\mathbf{\Delta}$에서는 어긋나는 항이 $\frac{6z^{13}}{\pi i}\,\mathbf{\Delta}(z)$이다.
:::

:::exercise[Δ 의 제곱근]
1. $m$이 자연수이고 $k$가 정수이며 $f \in \mathbf{M}_k$가 $f^m = \mathbf{\Delta}$를 만족하면 $m = 1$임을 보여라.
2. 모든 $z \in \mathfrak{H}$에서 $g(z)^2 = \mathbf{\Delta}(z)$이고 $g(z + 1) = -g(z)$인 정칙함수 $g : \mathfrak{H} \to \mathbb{C}$가 있음을 보여라.
3. 2번의 모든 $g$가 모든 $z \in \mathfrak{H}$에서 $g(-1/z) = -z^6 g(z)$를 만족함을 보여라.
:::

:::solution
1. $\mathbf{\Delta}$가 영함수가 아니므로 $f$도 영함수가 아니다. [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (5)의 (iii)과 [[modular-discriminant|모듈러 판별식]]의 (2)에 의해
   $$
   m \operatorname{ord}_\infty(f) = \operatorname{ord}_\infty(\mathbf{\Delta}) = 1
   $$
   이다. $\operatorname{ord}_\infty(f)$는 $0$ 이상인 정수이므로 $m = 1$이다.
2. "모듈러 판별식"의 (1)에 의해 모든 $z \in \mathfrak{H}$에서 $n$번째 항이 $\frac{\sigma_1(n)}{n}q^n$인 급수가 수렴한다. [[q-expansion|주기함수의 q-전개]]의 (1)과 (5)에 의해 그 합을 값으로 갖는 함수
   $$
   L(z) = \sum_{n=1}^{\infty} \frac{\sigma_1(n)}{n}\,q^n
   $$
   은 $q$-전개를 갖는다. 곧 정칙함수이고 $L(z + 1) = L(z)$이다. 이제
   $$
   g(z) = \exp\bigl(\pi i z - 12 L(z)\bigr)
   $$
   로 두면 $g$는 정칙함수이고, $\mathbf{\Delta}$의 정의에 의해 $g(z)^2 = \exp\bigl(2\pi i z - 24L(z)\bigr) = \mathbf{\Delta}(z)$이다. 또 $g(z + 1) = \exp(\pi i)\,g(z) = -g(z)$이다.
3. $\mathbf{\Delta}$의 모든 값이 $0$이 아니므로 $g$의 모든 값도 $0$이 아니다. $r(z) = \frac{g(-1/z)}{z^6 g(z)}$로 두면 $r$는 정칙함수이고, [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (1)에 의해
   $$
   r(z)^2 = \frac{\mathbf{\Delta}(-1/z)}{z^{12}\,\mathbf{\Delta}(z)} = 1
   $$
   이다. 곧 모든 $z$에서 $r(z)$는 $1$이거나 $-1$이다. $-1/i = i$이므로 $r(i) = \frac{1}{i^6} = -1$이다. $r$는 $i$에서 연속이므로 $i$를 중심으로 하는 어떤 열린 원판에서 $|r(z) + 1| < 2$이고, 그 원판에서는 $r(z) = -1$이다. [[upper-half-plane|상반평면]]의 (1)에 의해 $\mathfrak{H}$는 영역이므로 [[identity-theorem|일치 정리]]의 (3)에 의해 모든 $z \in \mathfrak{H}$에서 $r(z) = -1$이다.

1번에 의해 $\mathbf{\Delta}$는 다른 모듈러 형식의 거듭제곱이 아니다. 2번의 $g$는 정칙인 제곱근이고 무게 $6$의 두 등식을 부호만 빼고 만족한다. $S$와 $T$ 모두에서 부호 $-1$이 붙는다.
:::
