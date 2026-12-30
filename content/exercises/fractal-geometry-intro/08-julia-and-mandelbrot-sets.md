---
written_by: Claude
status: reviewed
sources:
  - ref: fornaess-complex-dynamics
    loc: "Exercise 1.6 (p.4) — 문제 '끌어당기는 고정점이 있을 때 나머지'의 1과 겹치는 계산(고정점과 그 미분계수를 구하고, c ≠ 1/4 이면 밀어내는 고정점이 있음을 보인다)"
added: 2026-12-30
---

:::exercise[망델브로 집합에 드는지 가리기]
다음 $c$가 $\operatorname{Mand}$의 원소인지 판정하라.

1. $c = -1 + i$
2. $c = \dfrac14 + \dfrac{i}{2}$
3. $c = -1 + \dfrac{i}{4}$

2의 $c$에 대하여 $f_c$의 두 고정점을 구하고, 줄리아 집합의 원소라고 말할 수 있는 것을 하나 찾아라.
:::

:::solution
**1.** $f_c(0) = -1 + i$이다. $(-1 + i)^2 = -2i$이므로 $f_c^2(0) = -1 - i$이고, $(-1 - i)^2 = 2i$이므로 $f_c^3(0) = -1 + 3i$이다. $|-1 + 3i| = \sqrt{10} > 2$이므로 [[mandelbrot-set]]의 (1)에 의해 $c \notin \operatorname{Mand}$이다.

**2.** $\lambda = i$이면 $\frac{\lambda}{2} - \frac{\lambda^2}{4} = \frac{i}{2} + \frac14 = c$이고 $|\lambda| = 1$이다. [[shape-of-the-mandelbrot-set]]의 (1)의 (iii)에 의해 $c \in \operatorname{Mand}$이다.

**3.** $|c - (-1)| = \frac14$이므로 $c \in C\left(-1, \frac14\right)$이고, 망델브로 집합 속의 심장형과 원판의 (2)의 (ii)에 의해 $c \in \operatorname{Mand}$이다.

**2의 고정점.** 고정점은 $z^2 - z + c = 0$의 근이고 두 근의 합은 $1$이다. $\frac{i}{2}$는 $\left(\frac{i}{2}\right)^2 + c = -\frac14 + \frac14 + \frac{i}{2} = \frac{i}{2}$이므로 고정점이고, 나머지는 $1 - \frac{i}{2}$이다. 고정점 $p$의 곱셈인자는 $2p$이므로([[julia-set]]의 (5)의 (i)) 차례로 $i$와 $2 - i$이다. $|2 - i| = \sqrt5 > 1$이므로 줄리아 집합의 (5)의 (iii)에 의해 $1 - \frac{i}{2} \in \mathrm{J}_c$이다. 곱셈인자의 절댓값이 $1$인 $\frac{i}{2}$에 대해서는 줄리아 집합의 (5)가 아무것도 말하지 않는다.
:::

:::exercise[0이 줄리아 집합의 원소인 경우]
1. $f_c$의 밀어내는 주기 궤도 $O$와 $f_c^k(0) \in O$인 정수 $k \ge 0$이 있으면 $0 \in \mathrm{J}_c$이고 $c \in \operatorname{Mand}$임을 보여라.
2. $c = i$일 때 $0$과 $i$가 $\mathrm{J}_i$의 원소임을 보여라. $\mathrm{K}_i$는 연결인가?
3. $c = 0$일 때 1의 가정이 성립하는가? $0 \in \mathrm{J}_0$인가?
:::

:::solution
**1.** [[julia-set]]의 (5)의 (iii)에 의해 $f_c^k(0) \in O \subseteq \mathrm{J}_c$이다. 줄리아 집합의 (1)에 의해 $z \in \mathrm{J}_c$인 것은 정확히 $f_c(z) \in \mathrm{J}_c$일 때이므로, $k$번 거슬러 올라가면 $0 \in \mathrm{J}_c$이다($k = 0$이면 바로 나온다). $\mathrm{J}_c \subseteq \mathrm{K}_c$이므로 $0 \in \mathrm{K}_c$, 곧 $c \in \operatorname{Mand}$이다.

**2.** $f_i(0) = i$, $f_i(i) = -1 + i$, $f_i(-1 + i) = -2i + i = -i$, $f_i(-i) = -1 + i$이다. 따라서 $O = \{-1 + i, -i\}$는 주기 $2$인 주기 궤도이고, 줄리아 집합의 (5)의 (i)에 의해 곱셈인자는
$$
\begin{aligned}
2^2 \cdot (-1 + i)(-i) &= 4(i - i^2) \\
&= 4 + 4i
\end{aligned}
$$
이다. 절댓값은 $4\sqrt2 > 1$이므로 $O$는 밀어낸다. $f_i^2(0) \in O$이므로 1에 의해 $0 \in \mathrm{J}_i$이고, $i = f_i(0) \in \mathrm{J}_i$이다. $i \in \operatorname{Mand}$이므로 [[connected-filled-julia-sets]]의 (3)에 의해 $\mathrm{K}_i$는 연결이다. $0 \in \mathrm{J}_i$이므로 $0$에 아무리 가까운 곳에도 궤도가 유계가 아닌 점이 있다(줄리아 집합의 (2)의 (i)).

**3.** $0$은 $f_0$의 고정점이고 곱셈인자는 $0$이다. $0$의 궤도는 $\{0\}$뿐이고 이것은 밀어내지 않으므로 1의 가정은 성립하지 않는다. 줄리아 집합의 (5)의 (ii)에 의해 $0$은 $\mathrm{K}_0$의 내부의 점이므로 $0 \notin \mathrm{J}_0$이다. 그래도 $0 \in \operatorname{Mand}$이다.
:::

:::exercise[주기 궤도의 개수]
$c \notin \operatorname{Mand}$라 하자.

1. $f_c$의 주기 $3$인 주기 궤도와 주기 $4$인 주기 궤도의 개수를 구하라.
2. $p$가 소수이면 $f_c$의 주기 $p$인 주기 궤도는 정확히 $\dfrac{2^p - 2}{p}$개임을 보여라. 이로부터 $p$가 $2^p - 2$를 나눈다는 것을 얻어라.
3. $c \in \operatorname{Mand}$이면 2의 개수가 달라질 수 있음을 보여라.
:::

:::solution
[[cantor-julia-sets]]의 (5)의 (iii)에 의해 모든 자연수 $n$에서 $f_c^n(z) = z$인 $z$는 정확히 $2^n$개이다. [[periodic-point-of-a-map]]의 (1)에 의해 이것은 주기가 $n$의 약수인 점 전체의 개수이고, 같은 항목의 (2)와 (3)에 의해 주기 $n$인 점들은 원소가 $n$개씩인 서로소인 주기 궤도로 나뉜다.

**1.** $3$의 약수는 $1$, $3$이다. 고정점은 $2$개이므로 주기 $3$인 점은 $2^3 - 2 = 6$개이고 주기 궤도는 $2$개이다. $4$의 약수는 $1$, $2$, $4$이고, 주기가 $1$이나 $2$인 점은 $f_c^2(z) = z$인 점 $4$개이다. 주기 $4$인 점은 $2^4 - 4 = 12$개이고 주기 궤도는 $3$개이다.

**2.** 소수 $p$의 양의 약수는 $1$과 $p$뿐이다. $f_c^p(z) = z$인 점 $2^p$개에서 고정점 $2$개를 빼면 주기 $p$인 점은 $2^p - 2$개이고, 이것이 원소가 $p$개씩인 주기 궤도로 나뉘므로 주기 궤도는 $\frac{2^p - 2}{p}$개이다. 개수는 정수이므로 $p$는 $2^p - 2$를 나눈다. $c = 3$처럼 $\operatorname{Mand}$의 원소가 아닌 $c$가 있으므로([[mandelbrot-set]]의 (2)) 이 결론은 모든 소수 $p$에서 성립한다.

**3.** $c = -\frac34$이면 [[shape-of-the-mandelbrot-set]]의 (2)의 (i)에 의해 $f_c$에는 주기 $2$인 점이 없다. $c \notin \operatorname{Mand}$일 때 주기 $2$인 주기 궤도는 $\frac{2^2 - 2}{2} = 1$개이므로 다르다. 망델브로 집합의 (4)에 의해 $-\frac34 \in \operatorname{Mand}$이다.
:::

:::exercise[차원의 어림을 숫자로]
1. $|c| = 12$이면 $\dfrac13 \le \dim_{\mathrm H} \mathrm{J}_c \le \overline{\dim}_{\mathrm B} \mathrm{J}_c \le \dfrac25$임을 보여라.
2. $6 \le |c| \le 2^{16}$이면 $\dim_{\mathrm H} \mathrm{J}_c \ge \dfrac1{10}$이고, $|c| > 2^{19}$이면 $\overline{\dim}_{\mathrm B} \mathrm{J}_c < \dfrac1{10}$임을 보여라.
3. $|c| = 12$이면 $\mathscr{H}^{1/2}(\mathrm{J}_c) = 0$이고 $\mathscr{H}^{1/4}(\mathrm{J}_c) = \infty$임을 보여라.
:::

:::solution
**1.** $R = \frac{1 + \sqrt{49}}{2} = 4$이고 $12 > \frac54 + \frac{\sqrt5}{2}$이다. $2R = 8 = 2^3$이고 $2\sqrt{|c| - R} = 2\sqrt8 = 2^{5/2}$이므로 [[dimension-of-cantor-julia-sets]]의 (2)의 양 끝은
$$
\frac{\ln 2}{\ln 2^3} = \frac13, \qquad \frac{\ln 2}{\ln 2^{5/2}} = \frac25
$$
이다.

**2.** c 의 절댓값이 클 때 줄리아 집합의 차원의 (3)을 쓴다. $6 \le |c| \le 2^{16}$이면 $\ln|c| + 4\ln 2 \le 20\ln 2$이므로
$$
\dim_{\mathrm H} \mathrm{J}_c \ge \frac{2\ln 2}{20\ln 2} = \frac1{10}
$$
이다. $|c| > 2^{19}$이면 $\ln|c| + \ln 2 > 20\ln 2$이므로
$$
\overline{\dim}_{\mathrm B} \mathrm{J}_c < \frac{2\ln 2}{20\ln 2} = \frac1{10}
$$
이다.

**3.** 1에 의해 $\frac14 < \frac13 \le \dim_{\mathrm H} \mathrm{J}_c \le \frac25 < \frac12$이므로 [[hausdorff-dimension]]의 (1)에서 바로 나온다.
:::

:::exercise[탈출 속도 함수를 정하는 두 성질]
$c$는 복소수이고, 함수 $h : \mathbb{C} \to \mathbb{R}$가 다음 두 조건을 만족한다고 하자.

- (가) 모든 복소수 $z$에서 $h(f_c(z)) = 2h(z)$이다.
- (나) 실수 $B$가 있어 모든 복소수 $z$에서 $\bigl|h(z) - \ln^{+}|z|\bigr| \le B$이다.

1. $h = \operatorname{grn}_c$임을 보여라. $h$가 연속이라고는 가정하지 않는다.
2. 모든 복소수 $z$에서 $\operatorname{grn}_{\overline{c}}(\overline{z}) = \operatorname{grn}_c(z)$임을 1로 보여라.
3. (나)를 빼면 $h = \operatorname{grn}_c$가 아닐 수 있음을 보여라.
:::

:::solution
**1.** $e(z) = h(z) - \operatorname{grn}_c(z)$라 하자. (가)와 [[escape-rate-function]]의 (2)에 의해 $e(f_c(z)) = 2e(z)$이고, 귀납법으로 $e(f_c^n(z)) = 2^n e(z)$이다. (나)와 탈출 속도 함수의 (5)에 의해 모든 복소수 $w$에서
$$
\begin{aligned}
|e(w)| &\le \bigl|h(w) - \ln^{+}|w|\bigr| \\
&\qquad + \bigl|\ln^{+}|w| - \operatorname{grn}_c(w)\bigr| \\
&\le B + A_c
\end{aligned}
$$
이다. $w = f_c^n(z)$를 넣으면 모든 $n \ge 0$에서 $|e(z)| = 2^{-n}|e(f_c^n(z))| \le 2^{-n}(B + A_c)$이므로 $e(z) = 0$이다.

**2.** $h(z) = \operatorname{grn}_{\overline{c}}(\overline{z})$로 두고 두 조건을 확인한다. $\overline{f_c(z)} = \overline{z}^2 + \overline{c} = f_{\overline{c}}(\overline{z})$이므로
$$
\begin{aligned}
h(f_c(z)) &= \operatorname{grn}_{\overline{c}}\bigl(f_{\overline{c}}(\overline{z})\bigr) \\
&= 2\operatorname{grn}_{\overline{c}}(\overline{z}) = 2h(z)
\end{aligned}
$$
이고 (가)가 성립한다. $|\overline{z}| = |z|$이므로 탈출 속도 함수의 (5)를 $\overline{c}$와 $\overline{z}$에 쓰면 $\bigl|h(z) - \ln^{+}|z|\bigr| \le A_{\overline{c}}$이고 (나)가 성립한다. 1에 의해 $h = \operatorname{grn}_c$이다.

**3.** 모든 점에서 값이 $0$인 함수 $h$는 (가)를 만족한다. $\mathrm{K}_c$는 유계이므로 $\mathrm{K}_c$의 원소가 아닌 $z$가 있고, 탈출 속도 함수의 (3)에 의해 그 점에서 $\operatorname{grn}_c(z) > 0 = h(z)$이다. 이 $h$에서는 $\ln^{+}|z|$가 유계가 아니므로 (나)가 성립하지 않는다.
:::

:::exercise[끌어당기는 고정점이 있을 때 나머지]
$f_c$가 끌어당기는 고정점 $p$를 갖는다고 하고 그 곱셈인자를 $\lambda$라 하자.

1. $f_c$의 고정점은 정확히 두 개이고, $p$가 아닌 고정점은 밀어냄을 보여라.
2. $f_c$의 주기 $2$인 주기 궤도는 정확히 하나이고, 밀어냄을 보여라.
3. $\mathrm{J}_c$에 주기가 $2$ 이하인 점은 몇 개인가?
:::

:::solution
$|\lambda| < 1$이고 $\lambda = 2p$이며, [[shape-of-the-mandelbrot-set]]의 (1)의 (i)에 의해 $c = \frac{\lambda}{2} - \frac{\lambda^2}{4}$이다.

**1.** 고정점은 $z^2 - z + c = 0$의 근이므로 $p$와 $1 - p$이다. $p = 1 - p$이면 $\lambda = 2p = 1$이 되어 $|\lambda| < 1$에 어긋나므로 두 근은 서로 다르다. $1 - p$의 곱셈인자는 $2(1 - p) = 2 - \lambda$이고 $|2 - \lambda| \ge 2 - |\lambda| > 1$이므로 이 고정점은 밀어낸다.

**2.** $c = -\frac34$이면 $\lambda^2 - 2\lambda - 3 = (\lambda - 3)(\lambda + 1) = 0$이므로 $\lambda$는 $3$이나 $-1$이고 $|\lambda| < 1$에 어긋난다. 따라서 $c \ne -\frac34$이고, 망델브로 집합 속의 심장형과 원판의 (2)의 (i)에 의해 주기 $2$인 주기 궤도는 정확히 하나이며 그 곱셈인자는
$$
\begin{aligned}
4(c + 1) &= 4 + 2\lambda - \lambda^2 \\
&= 5 - (\lambda - 1)^2
\end{aligned}
$$
이다. $|\lambda - 1| < 2$이므로 $|4(c + 1)| \ge 5 - |\lambda - 1|^2 > 1$이다. 곧 밀어낸다.

**3.** [[julia-set]]의 (5)의 (iii)에 의해 1의 고정점 $1 - p$와 2의 두 점은 $\mathrm{J}_c$의 원소이다. (5)의 (ii)에 의해 $p$는 $\mathrm{K}_c$의 내부의 점이고 $\mathrm{J}_c = \partial\mathrm{K}_c$의 원소가 아니다. 따라서 세 개이다.
:::

:::exercise[채워진 줄리아 집합이 실수축에 드는 경우]
1. $c$가 $c \le -2$인 실수이면 $\mathrm{J}_c$의 모든 점이 실수임을 보여라.
2. 1의 $c$에서 $\mathrm{K}_c$의 모든 점도 실수임을 보여라.
3. 거꾸로 $\mathrm{K}_c$의 모든 점이 실수이면 $c$는 $c \le -2$인 실수임을 보여라.
:::

:::solution
**1.** $p = \frac{1 + \sqrt{1 - 4c}}{2}$로 두자. $1 - 4c \ge 9$이므로 $p \ge 2$이고, $p^2 - p + c = 0$이므로 $p$는 고정점이다. 곱셈인자는 $2p \ge 4$이므로 [[julia-set]]의 (5)의 (iii)에 의해 $p \in \mathrm{J}_c$이다.

$w$가 $-p \le w \le p$인 실수이고 $f_c(z) = w$라 하자. $c = p - p^2$이므로
$$
\begin{aligned}
z^2 = w - c &\ge -p - p + p^2 \\
&= p(p - 2) \ge 0
\end{aligned}
$$
이고 $z^2 \le p - c = p^2$이다. $z^2$이 $0$ 이상 $p^2$ 이하인 실수이므로 $z$는 $-p \le z \le p$인 실수이다. $p$에서 시작해 이것을 되풀이하면, 어떤 $n \ge 0$에서 $f_c^n(z) = p$인 $z$는 모두 $[-p, p]$의 실수이다. [[preimages-are-dense-in-the-julia-set]]의 (2)에 의해 이런 $z$ 전체의 집합은 $\mathrm{J}_c$에서 조밀하다. $[-p, p]$에 해당하는 집합은 $\mathbb{C}$에서 닫힌집합이므로 $\mathrm{J}_c$는 그 부분집합이다.

**2.** 실수가 아닌 $z \in \mathrm{K}_c$가 있다고 하자. $z$를 품는 열린 반평면(허수부가 양수인 점 전체 또는 음수인 점 전체)을 $H$라 하자. 1에 의해 $H \cap \mathrm{J}_c = \emptyset$이고, 줄리아 집합의 (1)에 의해 $\mathrm{K}_c = \operatorname{Int}\mathrm{K}_c \cup \mathrm{J}_c$이므로 $H \cap \mathrm{K}_c = H \cap \operatorname{Int}\mathrm{K}_c$이다. 왼쪽은 $H$에서 닫힌집합이고 오른쪽은 $H$에서 열린집합이며, $z$를 품으므로 공집합이 아니다. $H$는 볼록하므로 연결이고, 따라서 $H \subseteq \mathrm{K}_c$이다. $H$는 유계가 아니고 $\mathrm{K}_c$는 유계이므로([[filled-julia-set]]의 (2)의 (iii)) 모순이다.

**3.** 고정점은 모두 $\mathrm{K}_c$의 원소이므로(z²+c 의 채워진 줄리아 집합의 (3)의 (ii)) 실수이다. 고정점 하나를 $p'$이라 하면 $c = p' - p'^2$은 실수이고, $z^2 - z + c = 0$의 근이 실수이므로 $1 - 4c \ge 0$이다. $p = \frac{1 + \sqrt{1 - 4c}}{2} \ge \frac12$은 고정점이므로 $p \in \mathrm{K}_c$이고, 같은 항목의 (4)에 의해 $-p \in \mathrm{K}_c$이다. $z^2 = -p - c$인 복소수 $z$를 하나 잡으면 $f_c(z) = -p \in \mathrm{K}_c$이므로 같은 항목의 (3)의 (i)에 의해 $z \in \mathrm{K}_c$이고, 가정에 의해 $z$는 실수이다. 따라서
$$
0 \le z^2 = -p - c = p(p - 2)
$$
이고 $p > 0$이므로 $p \ge 2$이다. 그러면 $\sqrt{1 - 4c} = 2p - 1 \ge 3$이고 $c \le -2$이다.
:::

:::exercise[끌어당기는 고정점과 추이성]
$f_c$가 끌어당기는 고정점 $p$를 갖는다고 하자.

1. $0 < q < 1$, $r > 0$인 실수 $q$, $r$가 있어 $z \in B(p, r)$이면 $|f_c(z) - p| \le q|z - p|$이고 $B(p, r) \subseteq \mathrm{K}_c$임을 보여라.
2. $f_c$를 $\mathrm{K}_c$로 제한한 함수 $\mathrm{K}_c \to \mathrm{K}_c$는 추이적이 아님을 보여라.
3. 줄리아 집합에서 역상의 조밀성의 (4)와 비교하여, $c \notin \operatorname{Mand}$이면 2의 결론이 어떻게 되는지 말하라.
:::

:::solution
**1.** $p = p^2 + c$이므로 $f_c(z) - p = z^2 - p^2 = (z - p)(z + p)$이다. 곱셈인자는 $2p$이고 $|2p| < 1$이다. $|2p| < q < 1$인 $q$를 잡고 $r = q - |2p| > 0$으로 두면, $|z - p| < r$일 때 $|z + p| \le |2p| + |z - p| < q$이므로
$$
|f_c(z) - p| \le q|z - p|
$$
이다. 특히 $f_c(B(p, r)) \subseteq B(p, r)$이므로 $z \in B(p, r)$의 궤도는 $B(p, r)$에 머물러 유계이고 $z \in \mathrm{K}_c$이다.

**2.** 다음 두 집합은 공집합이 아니고 서로소이며, $\mathbb{C}$의 열린집합이면서 $\mathrm{K}_c$의 부분집합이므로 $\mathrm{K}_c$의 열린집합이다.
$$
\begin{aligned}
U &= B(p, qr), \\
V &= \{z \in \mathbb{C} : qr < |z - p| < r\}
\end{aligned}
$$
1에 의해 $z \in U$이면 $|f_c(z) - p| \le q|z - p| < qr$이므로 $f_c(U) \subseteq U$이고, 모든 $n \ge 0$에서 $f_c^n(U) \cap V \subseteq U \cap V = \emptyset$이다. 따라서 [[topological-transitivity]]의 정의에 의해 추이적이 아니다.

**3.** [[preimages-are-dense-in-the-julia-set]]의 (4)는 모든 $c$에서 $f_c|_{\mathrm{J}_c}$가 추이적이라고 말한다. $c \notin \operatorname{Mand}$이면 [[cantor-julia-sets]]의 (5)의 (i)에 의해 $\mathrm{K}_c = \mathrm{J}_c$이므로 $f_c$를 $\mathrm{K}_c$로 제한한 함수도 추이적이다. 2와 어긋나지 않는다. 같은 항목의 (5)의 (iv)에 의해 이때는 끌어당기는 고정점이 없다.
:::
