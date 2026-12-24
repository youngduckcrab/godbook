---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-24
---

:::exercise[호로사이클 토막 위쪽의 넓이]
$w$, $c$가 양의 실수이고 $\ell = \dfrac{w}{c}$라 하자. $z_0 = ic$, $z_1 = w + ic$이고
$$
\begin{aligned}
A = \{z \in \mathfrak{H} :\ &0 \le \operatorname{Re} z \le w, \\
&c \le \operatorname{Im} z\}
\end{aligned}
$$
라 한다.

1. $A$의 쌍곡 넓이가, $z_0$에서 $z_1$까지 호로사이클 $\operatorname{Im} z = c$를 따라 잰 쌍곡 길이와 같은 수 $\ell$임을 보여라.
2. $\operatorname{Fill}(z_0, z_1, [1 : 0])$의 쌍곡 넓이가 $\pi - 2\arccos\dfrac{\ell}{\sqrt{\ell^2 + 4}}$임을 보여라.
3. 호로사이클의 토막과 쌍곡 선분 $[z_0, z_1]_{\mathfrak{H}}$ 사이의 집합
   $$
   \begin{aligned}
   M = \Bigl\{z \in A :\ &\Bigl|z - \frac{w}{2}\Bigr| \\
   &\le \Bigl|z_0 - \frac{w}{2}\Bigr|\Bigr\}
   \end{aligned}
   $$
   의 쌍곡 넓이를 구하고, $\ell = 2$일 때의 값을 구하라.
:::

:::solution
**(1)** [[hyperbolic-area|쌍곡 넓이]]의 (5)의 (ii)에 $g = c$를 넣으면 $A$의 쌍곡 넓이는 $\int_0^w \tfrac{1}{c}\,dx = \tfrac{w}{c}$이다. [[horocycle|호로사이클]]의 (6)에 의해 토막의 쌍곡 길이도 $\tfrac{|z_1 - z_0|}{c} = \tfrac{w}{c}$이다.

**(2)** $z_0$에서의 각을 $\theta$라 하자. [[hyperbolic-angle|쌍곡 각]]의 (1)에 의해 $[1 : 0]$을 향한 방향은 $1$이고, $z_1$을 향한 방향은
$$
\operatorname{Cay}_{z_0}(z_1) = \frac{w}{w + 2ic} = \frac{w(w - 2ic)}{w^2 + 4c^2}
$$
을 그 절댓값으로 나눈 것이다. 실수부는
$$
\cos\theta = \frac{w}{\sqrt{w^2 + 4c^2}} = \frac{\ell}{\sqrt{\ell^2 + 4}}
$$
이다. 직선 $\operatorname{Re} z = \tfrac{w}{2}$에 대한 쌍곡 반사는 $z_0$과 $z_1$을 맞바꾸고 $[1 : 0]$을 고정하므로 $z_1$에서의 각도 $\theta$이다. [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]]의 (4)의 (i)에 의해 넓이는 $\pi - 2\theta$이다.

**(3)** $F = \operatorname{Fill}(z_0, z_1, [1 : 0])$, $\rho = |z_0 - \tfrac{w}{2}|$라 하자. $F$의 세 변은 $\operatorname{Re} z = 0$, $\operatorname{Re} z = w$, $|z - \tfrac{w}{2}| = \rho$에 들므로
$$
\begin{aligned}
F = \Bigl\{z \in \mathfrak{H} :\ &0 \le \operatorname{Re} z \le w, \\
&\Bigl|z - \frac{w}{2}\Bigr| \ge \rho\Bigr\}
\end{aligned}
$$
이다. $z \in F$이고 $x = \operatorname{Re} z$이면 $\bigl|x - \tfrac{w}{2}\bigr| \le \tfrac{w}{2}$이므로
$$
\begin{aligned}
(\operatorname{Im} z)^2 &\ge \frac{w^2}{4} + c^2 - \Bigl(x - \frac{w}{2}\Bigr)^2 \\
&\ge c^2
\end{aligned}
$$
이다. 곧 $F \subseteq A$이고 $A = F \cup M$이며, $F \cap M$은 반원 $|z - \tfrac{w}{2}| = \rho$의 부분집합이어서 쌍곡 넓이가 $0$이다(쌍곡 넓이의 (4)). $M$은 두 그래프 사이의 집합이므로 쌍곡 넓이를 갖는다(같은 항목의 (5)의 (i)). [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(M) \\
&\quad = \ell - \pi + 2\arccos\frac{\ell}{\sqrt{\ell^2 + 4}}
\end{aligned}
$$
이다. $\ell = 2$이면 $\arccos\tfrac{1}{\sqrt{2}} = \tfrac{\pi}{4}$이므로 값은 $2 - \tfrac{\pi}{2}$이고 약 $0.429$이다. $\ell$을 키우면 $F$의 넓이는 $\pi$보다 작게 남지만 $A$의 넓이는 끝없이 커지므로, $M$의 넓이도 끝없이 커진다.
:::

:::exercise[기본 영역을 반으로 나누는 두 방법]
$\mathbf{F}$를 $SL_2(\mathbb{Z})$의 기본 영역이라 하자.

1. $c \ge 1$이고, 높이 $\operatorname{Im} z = c$에서 자른 $\mathbf{F}$의 아래 조각과 위 조각의 쌍곡 넓이가 같다. $c$를 구하라.
2. $0 < t < \dfrac{1}{2}$이고, $\{z \in \mathbf{F} : |\operatorname{Re} z| \le t\}$의 쌍곡 넓이가 $\mathbf{F}$의 쌍곡 넓이의 반이다. $t$를 구하라.
3. 다음 집합 $N$의 쌍곡 넓이를 구하고, $z$를 $-1/z$로 보내는 함수가 $N$을 $\mathbf{F}$ 안으로 보냄을 보여라.
   $$
   \begin{aligned}
   N = \Bigl\{&z \in \mathfrak{H} : |\operatorname{Re} z| \le \frac{1}{2}, \\
   &\frac{\sqrt{3}}{2} \le \operatorname{Im} z,\ |z| \le 1\Bigr\}
   \end{aligned}
   $$
:::

:::solution
**(1)** [[area-of-the-fundamental-domain-of-sl2z|SL₂(ℤ) 의 기본 영역의 넓이]]의 (2)와 (3)에 의해 위 조각의 넓이는 $\tfrac{1}{c}$이고 전체는 $\tfrac{\pi}{3}$이다. $\tfrac{1}{c} = \tfrac{\pi}{6}$에서 $c = \tfrac{6}{\pi}$이다. $\pi < 4$이므로 $c \ge 1$이라는 조건에 맞는다. 약 $1.910$이다.

**(2)** 이 집합은 $|x| \le t$에서 그래프 $y = \sqrt{1 - x^2}$의 위쪽이므로 [[hyperbolic-area|쌍곡 넓이]]의 (5)의 (ii)와 [[inverse-cosine|아크코사인]]의 (3), (6)에 의해 넓이는
$$
\begin{aligned}
&\int_{-t}^{t} \frac{1}{\sqrt{1 - x^2}}\,dx \\
&\quad = \arccos(-t) - \arccos t \\
&\quad = \pi - 2\arccos t
\end{aligned}
$$
이다. 이것이 $\tfrac{\pi}{6}$이면 $\arccos t = \tfrac{5\pi}{12} = \tfrac{\pi}{4} + \tfrac{\pi}{6}$이고
$$
\begin{aligned}
t &= \cos\frac{\pi}{4}\cos\frac{\pi}{6} - \sin\frac{\pi}{4}\sin\frac{\pi}{6} \\
&= \frac{\sqrt{6} - \sqrt{2}}{4}
\end{aligned}
$$
이다. 약 $0.259$이다. 폭의 반을 조금 넘게 잘라야 넓이가 반이 된다.

**(3)** $|x| \le \tfrac{1}{2}$이면 $\tfrac{\sqrt{3}}{2} \le \sqrt{1 - x^2}$이므로 $N$은 두 그래프 사이의 집합이고, 쌍곡 넓이의 (5)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{area}_{\mathfrak{H}}(N) \\
&\quad = \int_{-1/2}^{1/2} \Bigl(\frac{2}{\sqrt{3}} - \frac{1}{\sqrt{1 - x^2}}\Bigr)dx \\
&\quad = \frac{2}{\sqrt{3}} - \frac{\pi}{3}
\end{aligned}
$$
이다. 약 $0.108$이다.

$z = x + yi \in N$($x$, $y$는 실수)이고 $w = -1/z$라 하자. $|w| = \tfrac{1}{|z|} \ge 1$이고 $\operatorname{Re} w = -\tfrac{x}{|z|^2}$이다. $|z|^2 \ge x^2 + \tfrac{3}{4}$이고
$$
\begin{aligned}
&x^2 + \frac{3}{4} - 2|x| \\
&\quad = \Bigl(\frac{1}{2} - |x|\Bigr)\Bigl(\frac{3}{2} - |x|\Bigr) \ge 0
\end{aligned}
$$
이므로 $|\operatorname{Re} w| \le \tfrac{|x|}{x^2 + 3/4} \le \tfrac{1}{2}$이다. 따라서 $w \in \mathbf{F}$이다.
:::

:::exercise[넓이의 반이 모인 테두리]
$p \in \mathfrak{H}$이고 $r$가 양의 실수일 때, 중심이 $p$이고 반지름이 $r$인 닫힌 쌍곡 원판을 $D(r)$라 하자.

1. $n$이 자연수이고 $0 < r_1 < \dots < r_n = r$이라 하자. $D(r_1)$과, $r_{k-1} \le d_{\mathfrak{H}}(p, z) \le r_k$인 점 $z$의 집합($2 \le k \le n$)이 모두 쌍곡 넓이가 같을 때 $\cosh r_k$를 구하라.
2. $D(r')$의 쌍곡 넓이가 $D(r)$의 쌍곡 넓이의 반이면 $r - r' < \ln 2$임을 보여라.
3. $\varepsilon > 0$이면, $r$가 충분히 클 때 (2)의 $r'$에 대하여 $r - r' > \ln 2 - \varepsilon$임을 보여라.
:::

:::solution
[[area-and-circumference-of-a-hyperbolic-circle|쌍곡원판의 넓이와 둘레]]의 (1)에 의해 $D(r)$의 넓이는 $2\pi(\cosh r - 1)$이고, $s < r$이면 $s$와 $r$ 사이의 고리의 넓이는 $2\pi(\cosh r - \cosh s)$이다.

**(1)** $u_0 = 1$, $u_k = \cosh r_k$로 두면 조건은 $u_k - u_{k-1}$이 $k$에 관계없이 같다는 것이다. 모두 더하면 $\cosh r - 1$이므로
$$
\cosh r_k = 1 + \frac{k}{n}(\cosh r - 1)
$$
이다. 이 값들은 $1$보다 크고 $k$를 따라 커지므로 실제로 이런 $r_k$가 있다.

**(2)** (1)에서 $n = 2$로 두면 $\cosh r' = \tfrac{1 + \cosh r}{2}$이고 $0 < r' < r$이다. $r \le \ln 2$이면 $r - r' < r \le \ln 2$이다. $r > \ln 2$라 하자. $\exp(-r) < \tfrac{1}{2}$이므로
$$
\begin{aligned}
&\cosh r' - \cosh(r - \ln 2) \\
&\ = \Bigl(\frac{1}{2} + \frac{\exp(r)}{4} + \frac{\exp(-r)}{4}\Bigr) \\
&\quad - \Bigl(\frac{\exp(r)}{4} + \exp(-r)\Bigr) \\
&\ = \frac{1}{2} - \frac{3}{4}\exp(-r) > 0
\end{aligned}
$$
이다. $r'$과 $r - \ln 2$는 모두 양수이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (1)에 의해 $r - \ln 2 < r'$이다.

**(3)** $\delta = r - r'$으로 두자. $\sinh r' < \cosh r'$이고 $\sinh\delta > 0$이므로
$$
\begin{aligned}
\cosh r &= \cosh r'\cosh\delta \\
&\quad + \sinh r'\sinh\delta \\
&< \exp(\delta)\cosh r'
\end{aligned}
$$
이다. 따라서
$$
\exp(\delta) > \frac{\cosh r}{\cosh r'} = \frac{2\cosh r}{1 + \cosh r}
$$
이다. $r$가 커지면 오른쪽은 $2$로 다가가므로, $r$가 충분히 크면 $2\exp(-\varepsilon)$보다 크다. 이때 $\delta > \ln 2 - \varepsilon$이다. 큰 원판에서는 넓이의 반이 언제나 테두리에서 거리 $\ln 2$ 안에 모여 있다.
:::

:::exercise[직각을 낀 두 변으로 구한 넓이]
$PQR$가 $R$에서 직각인 쌍곡 직각삼각형이고 직각을 낀 두 변의 길이가 $a$, $b$라 하자. $\operatorname{Fill}(P, Q, R)$의 쌍곡 넓이를 $S$로 쓴다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \sin S &= \frac{\sinh a\sinh b}{1 + \cosh a\cosh b}, \\
   \cos S &= \frac{\cosh a + \cosh b}{1 + \cosh a\cosh b}
   \end{aligned}
   $$
2. $\dfrac{\sin(S/2)}{\cos(S/2)} = \tanh\dfrac{a}{2}\tanh\dfrac{b}{2}$임을 보여라.
3. $S < \dfrac{ab}{2}$임을 보여라. 곧 쌍곡 직각삼각형의 넓이는 직각을 낀 두 변의 길이가 같은 유클리드 직각삼각형의 넓이보다 작다.
4. $a = b = \ln 3$일 때 $\sin S$를 구하라.
:::

:::solution
빗변의 길이를 $c$, 두 예각을 $\alpha$, $\beta$라 하자. [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]]의 (5)에 의해 $S = \tfrac{\pi}{2} - \alpha - \beta$이고, $0 < S < \tfrac{\pi}{2}$이다. 또 $\sin S = \cos(\alpha + \beta)$, $\cos S = \sin(\alpha + \beta)$이다.

**(1)** [[hyperbolic-right-triangle|쌍곡 직각삼각형]]의 (1), (2), (3)에 의해
$$
\begin{gathered}
\cosh c = \cosh a\cosh b, \\
\sin\alpha = \frac{\sinh a}{\sinh c}, \quad \sin\beta = \frac{\sinh b}{\sinh c}, \\
\cos\alpha = \cosh a\sin\beta, \\
\cos\beta = \cosh b\sin\alpha
\end{gathered}
$$
이다. 따라서
$$
\begin{aligned}
\sin S &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\
&= \sin\alpha\sin\beta\,(\cosh c - 1) \\
&= \frac{\sinh a\sinh b\,(\cosh c - 1)}{(\cosh c)^2 - 1} \\
&= \frac{\sinh a\sinh b}{\cosh c + 1}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\cos S \\
&= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\
&= (\sin\alpha)^2\cosh b \\
&\quad + (\sin\beta)^2\cosh a \\
&= \frac{(\sinh a)^2\cosh b + (\sinh b)^2\cosh a}{(\cosh c)^2 - 1}
\end{aligned}
$$
이다. $(\sinh a)^2 = (\cosh a)^2 - 1$과 $(\sinh b)^2 = (\cosh b)^2 - 1$을 넣으면 분자는 $(\cosh a\cosh b - 1)(\cosh a + \cosh b)$이고, 분모는 $(\cosh a\cosh b - 1)(\cosh a\cosh b + 1)$이다. 약분하면 둘째 식이다.

**(2)** 왼쪽은 $\tfrac{\sin S}{1 + \cos S}$이다. (1)에서
$$
1 + \cos S = \frac{(1 + \cosh a)(1 + \cosh b)}{1 + \cosh a\cosh b}
$$
이므로 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (6)에 의해
$$
\begin{aligned}
\frac{\sin S}{1 + \cos S} &= \frac{\sinh a}{1 + \cosh a} \cdot \frac{\sinh b}{1 + \cosh b} \\
&= \tanh\frac{a}{2}\tanh\frac{b}{2}
\end{aligned}
$$
이다.

**(3)** 실수 $x$에서의 값이 $x - \tanh x$인 함수의 도함수는 $(\tanh x)^2$이고 $x > 0$에서 양수이다. $0$에서의 값이 $0$이므로 $x > 0$이면 $\tanh x < x$이다. 또 $\sin x - x\cos x$의 도함수는 $x\sin x$이고 $0 < x < \pi$에서 양수이므로, $0 < x < \tfrac{\pi}{2}$이면 $x < \tfrac{\sin x}{\cos x}$이다. $x = \tfrac{S}{2}$로 두고 (2)를 쓰면
$$
\begin{aligned}
\frac{S}{2} &< \frac{\sin(S/2)}{\cos(S/2)} = \tanh\frac{a}{2}\tanh\frac{b}{2} \\
&< \frac{ab}{4}
\end{aligned}
$$
이다.

**(4)** $\cosh\ln 3 = \tfrac{5}{3}$, $\sinh\ln 3 = \tfrac{4}{3}$이므로
$$
\sin S = \frac{16/9}{1 + 25/9} = \frac{8}{17}
$$
이다. $S$는 약 $0.490$이고 $\tfrac{ab}{2} = \tfrac{(\ln 3)^2}{2}$은 약 $0.603$이다.
:::

:::exercise[다각형을 덮는 데 드는 삼각형의 개수]
이 문제에서 "삼각형"은 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]]의 채운 쌍곡 삼각형을 뜻한다. 이상점인 꼭짓점이 있어도 된다. $m$은 $3$ 이상인 정수이다.

1. 쌍곡 넓이가 $(m - 3)\pi$보다 큰 쌍곡 볼록 $m$각형은 삼각형 $m - 3$개로 덮을 수 없고, $m - 2$개로는 덮을 수 있음을 보여라.
2. 이상 $m$각형을 덮는 데 필요한 삼각형의 개수의 최솟값이 $m - 2$임을 보여라.
3. 이상 $m$각형은 세 꼭짓점이 모두 $\mathfrak{H}$의 점인 삼각형 유한 개로 덮을 수 없음을 보여라.
4. (1)에서 넓이에 관한 가정을 뺄 수 없음을, 삼각형 하나로 덮이는 쌍곡 볼록 사각형을 들어 보여라.
:::

:::solution
삼각형의 넓이는 모두 $\pi$ 이하이다(쌍곡 삼각형의 넓이의 (4)).

**(1)** $N$이 자연수이고 다각형 $\mathcal{P}$가 삼각형 $N$개의 합집합에 포함되면, [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)와 (3)의 (i)에 의해 $\operatorname{area}_{\mathfrak{H}}(\mathcal{P}) \le N\pi$이다. 그러므로 $N = m - 3$일 수 없다. $m = 3$이면 $0$개로 덮을 수 없다는 말이고, $\mathcal{P}$가 공집합이 아니므로 맞다.

$m - 2$개로 덮는 것은 $m$에 대한 귀납으로 보인다. $m = 3$이면 $\mathcal{P}$ 자신이 삼각형이다([[area-of-hyperbolic-polygons|쌍곡 다각형의 넓이]]의 (1)). $m \ge 4$이면 [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (6)에 의해 대각선 $[P_1, P_3]_{\mathfrak{H}}$이 $\mathcal{P}$를 삼각형 하나와 쌍곡 볼록 $(m - 1)$각형 하나로 나누고, 뒤의 것은 삼각형 $m - 3$개로 덮인다. 이 부분에는 넓이에 관한 가정을 쓰지 않았다.

**(2)** 쌍곡 다각형의 넓이의 (6)에 의해 이상 $m$각형은 삼각형 $m - 2$개의 합집합이고 넓이는 $(m - 2)\pi$이다. $N$개로 덮이면 (1)에서처럼 $(m - 2)\pi \le N\pi$이다.

**(3)** 세 꼭짓점이 모두 $\mathfrak{H}$의 점인 삼각형은 콤팩트이고, 콤팩트 집합 유한 개의 합집합은 콤팩트이다. 이상 $m$각형 $\mathcal{I}$는 $\mathfrak{H}$에서 닫힌집합이므로, 이런 합집합에 포함되면 콤팩트이다. 그러나 $\mathcal{I}$는 이상 삼각형을 포함하고, 이상 삼각형은 콤팩트가 아닌 닫힌집합이다(쌍곡 삼각형의 넓이의 (2)의 (iii)). 콤팩트 집합의 닫힌 부분집합은 콤팩트이므로 이것은 어긋난다. (1)과 달리 넓이로는 이 까닭이 보이지 않는다. 넓이만 보면 모자라지 않기 때문이다.

**(4)** $PQR$가 쌍곡 삼각형이고 $S$는 $[P, Q]_{\mathfrak{H}}$의, $T$는 $[P, R]_{\mathfrak{H}}$의 양 끝이 아닌 점이라 하자. $S$, $Q$, $R$, $T$가 볼록한 꼭짓점 열임을 확인한다. [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]]의 (3), (4)를 쓴다.

- $S$와 $Q$를 지나는 직선은 $P$와 $Q$를 지나는 직선이다. $R$는 그 위에 있지 않고, $T$는 $P$에서 $R$를 향한 반직선의 점이므로 $R$와 같은 쪽에 있다.
- $R$와 $T$를 지나는 직선에서도 같은 까닭으로 $S$와 $Q$가 같은 쪽에 있다.
- $Q$와 $R$를 지나는 직선에서 $S$와 $T$는 모두 $P$와 같은 쪽에 있다.
- $T$와 $S$를 지나는 직선 $K$는 $P$를 지나지 않는다. $P$를 지나면 $K$는 $P$, $S$, $Q$를 지나는 직선이면서 $P$, $T$, $R$를 지나는 직선이 되기 때문이다. 같은 까닭으로 $Q$와 $R$도 $K$ 위에 있지 않다. $[P, Q]_{\mathfrak{H}}$가 $S$에서, $[P, R]_{\mathfrak{H}}$가 $T$에서 $K$와 만나므로 $Q$와 $R$는 모두 $P$의 다른 쪽에 있고, 따라서 둘은 같은 쪽에 있다.

네 점은 모두 $\operatorname{Fill}(P, Q, R)$에 들고 이 집합은 쌍곡 볼록이므로, 네 점의 쌍곡 볼록 껍질인 사각형은 이 삼각형 하나로 덮인다. $m - 3 = 1$개로 덮이는 사각형이다. (1)에 의해 이 사각형의 넓이는 $\pi$ 이하이다.
:::

:::exercise[넓이는 지키지만 거리는 지키지 않는 전단사]
$u(x) = x + x^3$으로 정한 함수 $u : \mathbb{R} \to \mathbb{R}$에 대하여, $\mathfrak{H}$의 점 $x + yi$($x$, $y$는 실수)에서의 값이
$$
\Phi(x + yi) = u(x) + iu'(x)y
$$
인 함수 $\Phi : \mathfrak{H} \to \mathfrak{H}$를 생각하자.

1. $\Phi$가 $\mathfrak{H}$에서 $\mathfrak{H}$로의 전단사임을 보여라.
2. $a < b$이고 $g : [a, b] \to \mathbb{R}$가 양수 값만 갖는 연속함수라 하자. $a \le \operatorname{Re} z \le b$이고 $g(\operatorname{Re} z) \le \operatorname{Im} z$인 $z \in \mathfrak{H}$ 전체의 집합을 $S_g$라 하면, $\Phi(S_g)$는 쌍곡 넓이를 갖고 그 값은 $S_g$의 쌍곡 넓이와 같음을 보여라.
3. $\Phi$가 쌍곡 등거리사상이 아님을 보여라.
:::

:::solution
**(1)** $u'(x) = 1 + 3x^2 > 0$이므로 $u$는 순증가이고 연속이며, 위로도 아래로도 유계가 아니므로 $\mathbb{R}$에서 $\mathbb{R}$로의 전단사이다. $\xi + \eta i \in \mathfrak{H}$이면 $u(x) = \xi$인 $x$가 정확히 하나이고, 그 $x$에서 $u'(x)y = \eta$인 $y$는 $\tfrac{\eta}{u'(x)} > 0$ 하나이다.

**(2)** $u$를 $[a, b]$로 제한한 함수의 역함수를 $v : [u(a), u(b)] \to [a, b]$라 하자. $v$는 연속이다([[inverse-of-strictly-monotone-function|순단조함수의 역함수]]의 (3)). $[u(a), u(b)]$의 원소 $\xi$에서
$$
G(\xi) = u'(v(\xi))\,g(v(\xi))
$$
로 두면 $G$는 양수 값만 갖는 연속함수이다. $z = x + yi$이고 $\Phi(z) = \xi + \eta i$이면 $\xi = u(x)$이고, $g(x) \le y$인 것은 $G(\xi) \le \eta$인 것과 같다. 따라서 $\Phi(S_g)$는 $u(a) \le \operatorname{Re} w \le u(b)$이고 $G(\operatorname{Re} w) \le \operatorname{Im} w$인 $w$ 전체의 집합이다. [[hyperbolic-area|쌍곡 넓이]]의 (5)의 (ii)에 의해 이 집합은 쌍곡 넓이를 갖고, [[change-of-variables|치환적분]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{area}_{\mathfrak{H}}(\Phi(S_g)) &= \int_{u(a)}^{u(b)} \frac{1}{G(\xi)}\,d\xi \\
&= \int_a^b \frac{u'(x)}{u'(x)g(x)}\,dx \\
&= \int_a^b \frac{1}{g(x)}\,dx
\end{aligned}
$$
이다. 이것은 $S_g$의 쌍곡 넓이이다.

**(3)** $\Phi(i) = i$이고 $\Phi(1 + i) = 2 + 4i$이다. [[hyperbolic-distance|상반평면의 쌍곡 거리]]의 (1)에 의해
$$
\begin{aligned}
\cosh d_{\mathfrak{H}}(i, 1 + i) &= \frac{3}{2}, \\
\cosh d_{\mathfrak{H}}(i, 2 + 4i) &= 1 + \frac{4 + 9}{8} \\
&= \frac{21}{8}
\end{aligned}
$$
이므로 거리가 보존되지 않는다. 쌍곡 등거리사상은 쌍곡 넓이를 보존하지만([[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (4)), 이런 집합들의 넓이를 모두 지킨다는 것만으로는 등거리사상이라고 할 수 없다.
:::
