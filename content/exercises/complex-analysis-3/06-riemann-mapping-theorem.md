---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3.1절 Riemann mapping theorem, Exercise 6.3.2 (p.158) — 문제 '비스듬한 반평면과 원판의 리만 사상'과 같은 종류(출처는 띠, 사분면, 위쪽 반원판에서 정한 점의 리만 사상을 식으로 구하게 한다)"
added: 2026-12-23
---

:::exercise[비스듬한 반평면과 원판의 리만 사상]
$V = \{z \in \mathbb{C} : \operatorname{Re} z + \operatorname{Im} z > 1\}$, $H = \{z \in \mathbb{C} : \operatorname{Re} z > 0\}$이라 하자.

(1) $V$의 점 $1 + i$에서의 리만 사상과 그 점에서의 미분계수를 구하라.

(2) $B(1, 1)$의 점 $1/2$에서의 리만 사상과 그 점에서의 미분계수를 구하라.

(3) $B(1, 1) \subseteq H$이다. $H$의 점 $1/2$에서의 리만 사상의 미분계수를 구하고, (2)의 값과의 대소를 [[extremal-property-of-the-riemann-map|리만 사상의 극값 성질]]로 설명하라.
:::

:::solution
"예 (n)"은 [[riemann-map-examples|리만 사상의 예]]의 번호이다. 실수는 [[complex-field|복소수체]]의 (3)의 약속대로 복소수 자리에 쓴다.

**(1)** $z = x + iy$($x$, $y$는 실수)이면 $(1 - i)z$의 실수부는 $x + y$이다. 그러므로 $G(z) = (1 - i)z - 1$로 두면 $z \in V$인 것은 정확히 $\operatorname{Re} G(z) > 0$일 때이고, [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (1)에 의해 $G$는 $V$에서 $\mathbb{H}_0$으로의 쌍정칙 함수를 준다. 그 항목의 (5)의 (i)에 의해 $w$에서의 값이 $(w - 1)/(w + 1)$인 함수는 $\mathbb{H}_0$에서 $\mathbb{D}$로의 쌍정칙 함수이므로, 합성
$$
\begin{aligned}
h(z) &= \frac{G(z) - 1}{G(z) + 1} = \frac{(1 - i)z - 2}{(1 - i)z} \\
&= \frac{z - (1 + i)}{z}
\end{aligned}
$$
는 $V$에서 $\mathbb{D}$로의 쌍정칙 함수이다. 끝의 등식에는 $2/(1 - i) = 1 + i$를 썼다. $h(1 + i) = 0$이고 $h'(z) = (1 + i)/z^2$이므로 $h'(1 + i) = 1/(1 + i)$이고 그 절댓값은 $1/\sqrt{2}$이다. 예 (1)에서 $\lambda = |h'(1 + i)|/h'(1 + i) = (1 + i)/\sqrt{2}$이고, 구하는 리만 사상의 값은
$$
\frac{1 + i}{\sqrt{2}} \cdot \frac{z - (1 + i)}{z}
$$
이며 $1 + i$에서의 미분계수는 $1/\sqrt{2}$이다.

**(2)** $z \in B(1, 1)$에 $z - 1$을 대응시키는 함수는 $B(1, 1)$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $1/2$을 $-1/2$로 보낸다. 미분계수가 $1$이므로 예 (1)에서 $\lambda = 1$이고 리만 사상은
$$
\begin{aligned}
\varphi_{-1/2}(z - 1) &= \frac{z - 1/2}{1 + (z - 1)/2} \\
&= \frac{2z - 1}{z + 1}
\end{aligned}
$$
이다. $z$에서의 미분계수는 $3/(z + 1)^2$이므로 $1/2$에서는 $3/(9/4) = 4/3$이다. 예 (3)의 (i)의 $R/(R^2 - |q - c|^2) = 1/(1 - 1/4)$과 같은 값이다.

**(3)** $H = \mathbb{H}_0$이므로 예 (3)의 (ii)에 의해 미분계수는 $1/(2 \cdot \tfrac12) = 1$이다. $B(1, 1)$과 $H$는 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $B(1, 1) \subseteq H$이며 같지 않으므로, 극값 성질의 (5)에 의해 큰 영역 $H$의 미분계수가 작은 영역 $B(1, 1)$의 미분계수보다 작아야 한다. 실제로 $1 < 4/3$이다.
:::

:::exercise[반지름을 따라 자른 원판에서의 처음 두 걸음]
$0 < s < 1$이라 하고 $U_s = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ -1 < t \le -s\}$로 두자. $f_1 : U_s \to \mathbb{D}$를 $f_1(z) = z$로 정하고, $(f_n)$을 $p = 0$에서 $f_1$에서 시작하는 [[koebe-sequence|제곱근 반복의 열]], $c_n = f_n'(0)$, $\rho_n$을 $f_n$의 빠진 점의 반지름, $c = \lim_{n \to \infty} c_n$이라 하자.

(1) $\rho_1$과 $c_2$를 구하고 $c = c_2^2$임을 보여라.

(2) $\rho_2 = \sqrt{s}$임을 보이고 $c_3$을 구하라.

(3) $s = 1/16$일 때 $c_1, c_2, c_3, c$의 값을 구하라.
:::

:::solution
"걸음 (n)"은 [[koebe-square-root-step|빠진 점의 제곱근으로 넓히기]], "예 (n)"은 [[riemann-map-examples|리만 사상의 예]]의 번호이다. 예 (4)에서 $U_s$는 $0$에서의 리만 사상을 가지므로 $U_s$는 $\mathbb{D}$와 쌍정칙이고, [[simply-connected-regions-examples|단일연결 영역의 예]]의 (2)에 의해 단일연결 영역이다. 따라서 제곱근 성질을 갖는다.

**(1)** $f_1(U_s) = U_s$이므로 $f_1$의 빠진 점은 $-t$($s \le t < 1$)이고 절댓값이 가장 작은 것은 $-s$이다. 곧 $\rho_1 = s$, $q(f_1) = -s$이다. $c_1 = 1$이므로 걸음 (3)에 의해
$$
c_2 = \frac{1 + s}{2\sqrt{s}}
$$
이다. [[riemann-mapping-theorem|리만 사상 정리]]의 (2)에 의해 $(f_n)$은 $U_s$의 점 $0$에서의 리만 사상 $f$로 국소적으로 고르게 수렴하고, 제곱근 반복의 열의 (4)에 의해 $c = f'(0)$이다. 예 (4)에 의해 이 값은
$$
\frac{(1 + s)^2}{4s} = c_2^2
$$
이다.

**(2)** 걸음 (2)의 함수를 $q = -s$에서 구한다. $\varphi_{-s}(z) = (z + s)/(1 + sz)$이고 $\varphi_{-s}^{-1} = \varphi_s$이다([[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (1)). $s \le t < 1$이면 $\varphi_{-s}(-t) = -(t - s)/(1 - st)$는 $-1$보다 크고 $0$ 이하인 실수이고, 거꾸로 $0 \le x < 1$이면 $\varphi_s(-x) = -(x + s)/(1 + sx)$는 $-1$보다 크고 $-s$ 이하인 실수이다. 끝의 말은
$$
\frac{x + s}{1 + sx} - s = \frac{x(1 - s^2)}{1 + sx} \ge 0
$$
이기 때문이다. 그러므로 $\varphi_{-s}(U_s)$는 $\mathbb{D}$에서 $-1 < x \le 0$인 실수 $x$를 뺀 집합 $\mathbb{D} \cap \Omega$이다.

[[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (3)의 (i)에 의해 제곱은 $\mathbb{H}_0$에서 $\Omega$로의 쌍정칙 함수를 주고 그 역함수는 $\exp(\tfrac12 \operatorname{Log} w)$이다. 이것으로 $g(z) = \exp(\tfrac12\operatorname{Log}\varphi_{-s}(z))$를 $\varphi_{-s} \circ f_1$의 정칙 제곱근으로 잡으면, $|g(z)|^2 = |\varphi_{-s}(z)|$이므로 $g(U_s)$는 $\{w \in \mathbb{D} : \operatorname{Re} w > 0\}$이다. $\varphi_{-s}(0) = s$이므로 $g(0) = \sqrt{s}$이다. $a = \sqrt{s}$로 쓰면 걸음 (2)에 의해
$$
f_2(z) = \frac{g(0)}{\sqrt{s}}\,\varphi_a(g(z)) = \varphi_a(g(z))
$$
이다. $\varphi_a$는 $\mathbb{D}$의 전단사이므로 $f_2$의 빠진 점은 정확히 $w \in \mathbb{D}$, $\operatorname{Re} w \le 0$인 $w$에서의 $\varphi_a(w)$이다. 그런 $w$에서
$$
\begin{aligned}
&|w - a|^2 - a^2|1 - aw|^2 \\
&\quad = |w|^2(1 - a^4) \\
&\qquad - 2a(1 - a^2)\operatorname{Re} w \ge 0
\end{aligned}
$$
이므로 $|\varphi_a(w)| \ge a$이고, $w = 0$에서 $|\varphi_a(0)| = a$이다. 따라서 $\rho_2 = a = \sqrt{s}$이다. 걸음 (4)의 부등식 $\rho_2 \le \sqrt{\rho_1}$이 여기서는 등식이다. 걸음 (3)에 의해
$$
c_3 = \frac{1 + \sqrt{s}}{2\sqrt{\sqrt{s}}}\,c_2 = \frac{(1 + \sqrt{s})(1 + s)}{4\sqrt{s}\,\sqrt{\sqrt{s}}}
$$
이다.

**(3)** $s = 1/16$이면 $\sqrt{s} = 1/4$, $\sqrt{\sqrt{s}} = 1/2$이므로
$$
\begin{gathered}
c_1 = 1, \qquad c_2 = \frac{17/16}{1/2} = \frac{17}{8}, \\
c_3 = \frac{5/4}{1} \cdot \frac{17}{8} = \frac{85}{32}, \qquad c = \frac{289}{64}
\end{gathered}
$$
이다. 소수로 쓰면 차례로 $1$, $2.125$, 약 $2.656$, 약 $4.516$이다.
:::

:::exercise[점점 커지는 단일연결 영역의 합집합]
$(U_n)$이 $\mathbb{C}$의 공집합이 아닌 단일연결 영역의 열이고 모든 자연수 $n$에서 $U_n \subseteq U_{n+1}$이라 하자. $U$를 모든 $U_n$의 합집합이라 하고 $p \in U_1$이라 하자.

(1) $U$가 단일연결 영역임을 보여라.

(2) $U \ne \mathbb{C}$라 하고, $f_n$을 $U_n$의 점 $p$에서의 리만 사상, $f$를 $U$의 점 $p$에서의 리만 사상이라 하자. 실수열 $(f_n'(p))$가 $f'(p)$로 수렴함을 보여라.
:::

:::solution
**(1)** 열린집합의 합집합이므로 $U$는 열린집합이다. $U_n$은 모두 $\mathbb{C}$의 연결 부분집합이고 $p$를 공통으로 가지므로 [[union-of-connected-sets|연결집합의 합집합과 폐포]]의 (1)에 의해 $U$는 연결 부분집합이다. 곧 $U$는 공집합이 아닌 영역이다. [[characterizations-of-simply-connected-regions|단일연결 영역의 특징짓기]]의 (1)에 의해, $U$ 위의 값이 $0$이 되지 않는 모든 정칙함수가 정칙 로그를 가짐을 보이면 된다((라)이면 (가)이다).

$h : U \to \mathbb{C}$를 그런 정칙함수라 하자. [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(w_0) = h(p)$인 복소수 $w_0$이 있다. 이것을 하나 정해 둔다. "로그 (n)"은 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 n제곱근]]의 번호이다. 자연수 $n$에 대하여 로그 (5)에 의해 $h|_{U_n}$은 정칙 로그 $L$을 갖는다. $\exp(L(p)) = \exp(w_0)$이므로 복소 지수함수의 상의 (3)에 의해 $w_0 - L(p) = 2\pi i k$인 정수 $k$가 있고, $L + 2\pi i k$는 $p$에서의 값이 $w_0$인 $h|_{U_n}$의 정칙 로그이다. 로그 (3)에 의해 두 정칙 로그의 차는 상수이므로 $p$에서의 값이 $w_0$인 것은 하나뿐이다. 이것을 $L_n$이라 하자. $L_{n+1}|_{U_n}$도 $h|_{U_n}$의 정칙 로그이고 $p$에서의 값이 $w_0$이므로 $L_{n+1}|_{U_n} = L_n$이다. 따라서 $n \le m$이면 $U_n$에서 $L_m = L_n$이다.

그러므로 $z \in U$에 대하여 $z \in U_n$인 아무 $n$으로 $L(z) = L_n(z)$라 두면 $n$에 따르지 않는 함수 $L : U \to \mathbb{C}$가 정해진다. $U_n$에서 $L = L_n$이고 $U_n$은 열린집합이므로 $L$은 정칙함수이고, $U$에서 $\exp(L(z)) = h(z)$이다. 곧 $L$은 $h$의 정칙 로그이다. $L_n$은 조건으로 하나씩 정해졌으므로 고르는 일은 $w_0$ 하나뿐이다.

**(2)** $U_n \subseteq U$이므로 $U_n \ne \mathbb{C}$이고 $f_n$이 정해진다. [[extremal-property-of-the-riemann-map|리만 사상의 극값 성질]]의 (5)에 의해 모든 $n$에서 $f'(p) \le f_n'(p)$이다.

$0 < r < 1$이라 하자. $f^{-1} : \mathbb{D} \to U$는 연속이고 $C(0, r)$는 콤팩트이므로 $K = f^{-1}(C(0, r))$는 $U$에 드는 콤팩트 집합이다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)). 열린집합 $U_n$ 전체가 $K$를 덮으므로 [[compact-space|열린 덮개와 콤팩트 공간]]의 (3)에 의해 유한 개가 $K$를 덮고, $(U_n)$은 커지는 열이므로 $K \subseteq U_N$인 자연수 $N$이 있다. $n \ge N$이면 $K \subseteq U_n$이므로 $w \in B(0, r)$에서의 값이
$$
h(w) = f_n(f^{-1}(w))
$$
인 정칙함수 $h : B(0, r) \to \mathbb{D}$가 정해지고 $h(0) = f_n(p) = 0$이다. [[biholomorphic-function|쌍정칙 함수]]의 (1)에 의해 $h'(0) = f_n'(p)/f'(p)$이고, [[schwarz-lemma|슈바르츠 보조정리]]의 (4)의 (i)을 $M = 1$, 반지름 $r$로 쓰면 $h'(0) \le 1/r$이다. 정리하면 $n \ge N$인 모든 $n$에서
$$
f'(p) \le f_n'(p) \le \frac{f'(p)}{r}
$$
이다. 양의 실수 $\varepsilon$에 대하여 $f'(p)/r < f'(p) + \varepsilon$인 $r \in (0, 1)$을 잡으면, 그 $r$의 $N$ 이후로 $|f_n'(p) - f'(p)| < \varepsilon$이다.
:::

:::exercise[실수축에 대칭인 영역의 위쪽 절반]
$U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $\{\overline{z} : z \in U\} = U$이며, $q \in U$가 실수인 복소수라 하자. $f$를 $U$의 점 $q$에서의 리만 사상이라 하고 $U^+ = U \cap \mathfrak{H}$, $D^+ = \mathbb{D} \cap \mathfrak{H}$로 쓰자.

(1) $f(U^+) = D^+$임을 보여라.

(2) $U^+$는 $\mathbb{D}$와 쌍정칙임을 보여라.

(3) $z$에서의 값이 $2z/(1 + z^2)$인 함수가 $D^+$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다는 것을 (1)에서 끌어내라.
:::

:::solution
"예 (n)"은 [[riemann-map-examples|리만 사상의 예]]의 번호이다. $f$의 역함수를 $g : \mathbb{D} \to U$로 쓴다.

**(1)** 예 (6)의 (ii)에 의해 $U$의 모든 $z$에서 $f(\overline{z}) = \overline{f(z)}$이다. $w \in \mathbb{D}$이고 $z = g(w)$이면 $f(\overline{z}) = \overline{w}$이므로 $g(\overline{w}) = \overline{g(w)}$이다. $g$는 단사이므로 $w = \overline{w}$인 것은 정확히 $g(w) = \overline{g(w)}$일 때이다. 곧 $g(w)$가 실수인 것은 정확히 $w$가 실수일 때이다.

$D^+$의 두 점을 잇는 선분은 $D^+$에 들고, $w \in D^+$에서의 값이 $\operatorname{Im} g(w)$인 함수는 연속이며 $0$이 되지 않는다. $w_1$, $w_2 \in D^+$에서 부호가 다르면 두 점을 잇는 선분 위에서 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $0$이 되는 점이 있어 모순이므로, 부호는 $D^+$에서 하나이다.

그 부호는 양이다. $g(0) = q$이고 $g'(0) = 1/f'(q)$는 양의 실수이다. $0 < t < 1$인 실수 $t$에 대하여 $q$가 실수이므로
$$
\frac{\operatorname{Im} g(it)}{t} = \operatorname{Re} \frac{g(it) - g(0)}{it}
$$
이다. $t$가 $0$으로 갈 때 오른쪽은 $\operatorname{Re} g'(0) > 0$으로 수렴하므로 $\operatorname{Im} g(it) > 0$인 $t \in (0, 1)$이 있고, $it \in D^+$이다.

그러므로 $g(D^+) \subseteq U^+$이다. $w \in \mathbb{D}$이고 $\operatorname{Im} w < 0$이면 $\overline{w} \in D^+$이고 $\operatorname{Im} g(w) = -\operatorname{Im} g(\overline{w}) < 0$이며, $w$가 실수이면 $g(w)$도 실수이다. 따라서 $g(w) \in U^+$인 것은 정확히 $w \in D^+$일 때이고, $g$가 $\mathbb{D}$에서 $U$로의 전단사이므로 $g(D^+) = U^+$, 곧 $f(U^+) = D^+$이다.

**(2)** $D^+$는 열린집합이고 두 점을 잇는 선분을 모두 품으므로 [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)에 의해 단일연결 영역이다. $g$는 단사인 정칙함수이므로 같은 항목의 (2)에 의해 $U^+ = g(D^+)$도 단일연결 영역이다. $i/2 \in D^+$이므로 $U^+$는 공집합이 아니고, $U^+ \subseteq \mathfrak{H}$이므로 $\mathbb{C}$ 전체가 아니다. [[riemann-mapping-theorem|리만 사상 정리]]의 (1)에 의해 $U^+$는 $\mathbb{D}$와 쌍정칙이다. $U^+$가 연결이라는 것도 여기서 나온다.

**(3)** 예 (5)의 $W = \mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ 1 \le |t|\}$를 $U$로, $0$을 $q$로 두자. $\{\overline{z} : z \in W\} = W$이고, $W$는 $\mathbb{D}$와 쌍정칙이므로 $\mathbb{C}$ 전체가 아닌 단일연결 영역이다. 예 (5)에 의해 $w$에서의 값이 $2w/(1 + w^2)$인 함수 $\mathbb{D} \to W$는 $W$의 점 $0$에서의 리만 사상의 역함수, 곧 위의 $g$이다. $W$에서 뺀 점은 모두 실수이므로 $W \cap \mathfrak{H} = \mathfrak{H}$이다. (1)에 의해 $g(D^+) = \mathfrak{H}$이고, $g$의 $D^+$로의 제한은 단사인 정칙함수이므로 $D^+$에서 $\mathfrak{H}$로의 쌍정칙 함수를 준다.
:::

:::exercise[직사각형의 리만 사상의 미분계수 가두기]
$S = \operatorname{Strip}(-\pi/2, \pi/2)$, $Q = \{z \in S : |\operatorname{Re} z| < \ln 9\}$라 하자. $Q$는 직사각형의 안쪽이다. $f$를 $Q$의 점 $0$에서의 리만 사상이라 하자.

(1) $S$의 점 $0$에서의 리만 사상이 $k(z) = \dfrac{\exp(z) - 1}{\exp(z) + 1}$임을 보이고 $k'(0)$을 구하라.

(2) $B(0, 4/5) \subseteq k(Q)$임을 보여라.

(3) $\dfrac12 < f'(0) < \dfrac58$임을 보여라.
:::

:::solution
"극값 (n)"은 [[extremal-property-of-the-riemann-map|리만 사상의 극값 성질]], "기본 (n)"은 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 번호이다.

**(1)** 기본 (2)에 의해 $\exp$는 $S$에서 $\operatorname{Sect}(-\pi/2, \pi/2) = \mathbb{H}_0$으로의 쌍정칙 함수를 주고, 기본 (5)의 (i)에 의해 $w$에서의 값이 $(w - 1)/(w + 1)$인 함수는 $\mathbb{H}_0$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. 합성 $k$는 $S$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $k(0) = 0$이다. 또
$$
k'(z) = \frac{2\exp(z)}{(\exp(z) + 1)^2}
$$
이므로 $k'(0) = 1/2$이고 이것은 양의 실수이다. [[riemann-mapping-theorem|리만 사상 정리]]의 (1)에 의해 $k$가 $S$의 점 $0$에서의 리만 사상이다.

**(2)** $w \in B(0, 4/5)$라 하고 $k(z) = w$인 $z \in S$를 잡자. $\exp(z) = (1 + w)/(1 - w)$이므로 $\operatorname{Re} z = \ln\bigl(|1 + w|/|1 - w|\bigr)$이다([[complex-exponential-is-onto|복소 지수함수의 상]]의 (2)). $|1 + w|$와 $|1 - w|$는 모두 $1 - |w|$ 이상이고 $1 + |w|$ 이하이며 $1 - |w| > 1/5$, $1 + |w| < 9/5$이므로, 그 비는 $1/9$보다 크고 $9$보다 작다. $\ln$은 순증가이고 $\ln(1/9) = -\ln 9$이므로 $|\operatorname{Re} z| < \ln 9$, 곧 $z \in Q$이다.

**(3)** $Q$는 열린집합이고 두 점을 잇는 선분을 모두 품으므로 단일연결 영역이다([[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)). $V = k(Q)$로 두면 같은 항목의 (2)에 의해 $V$도 단일연결 영역이고 $V \subseteq \mathbb{D}$이다. $h$를 $V$의 점 $0$에서의 리만 사상이라 하자. $h \circ k|_Q$는 $Q$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $0$에서의 값이 $0$, 미분계수가 $h'(0)k'(0) = h'(0)/2 > 0$이다. 리만 사상 정리의 (1)의 유일성에 의해 $f = h \circ k|_Q$이고
$$
f'(0) = \frac{h'(0)}{2}
$$
이다.

(2)에 의해 $B(0, 4/5) \subseteq V \subseteq \mathbb{D}$이다. [[riemann-map-examples|리만 사상의 예]]의 (3)의 (i)에 의해 $0$에서의 리만 사상의 미분계수는 $\mathbb{D}$에서 $1$, $B(0, 4/5)$에서 $5/4$이다. 극값 (5)에 의해 $1 \le h'(0) \le 5/4$이고, 왼쪽이 등식인 것은 $V = \mathbb{D}$일 때, 오른쪽이 등식인 것은 $V = B(0, 4/5)$일 때뿐이다. $Q \ne S$이고 $k$는 $S$에서 $\mathbb{D}$로의 전단사이므로 $V \ne \mathbb{D}$이다. 또 $w = 9i/10$이면 $w \in \mathbb{D}$이고 $|1 + w| = |1 - w|$이므로, (2)의 계산에서 $k(z) = w$인 $z \in S$는 $\operatorname{Re} z = 0$을 만족하여 $Q$에 든다. 곧 $w \in V$이지만 $w \notin B(0, 4/5)$이므로 $V \ne B(0, 4/5)$이다. 따라서 $1 < h'(0) < 5/4$이고 $1/2 < f'(0) < 5/8$이다.
:::

:::exercise[점 하나를 뺀 원판에서의 극값]
$G = \mathbb{D} - \{0\}$, $p \in G$라 하자.

(1) 모든 정칙함수 $h : G \to \mathbb{D}$에 대하여 $G$에서 $h$와 같은 정칙함수 $\widetilde{h} : \mathbb{D} \to \mathbb{D}$가 있음을 보여라.

(2) 모든 정칙함수 $h : G \to \mathbb{D}$에서 $|h'(p)| \le \dfrac{1}{1 - |p|^2}$이고, 등식이 되는 $h$가 있음을 보여라.

(3) (2)에서 등식이 되는 $h$는 어느 것도 $G$에서 $\mathbb{D}$로의 전사가 아님을 보여라. [[extremal-property-of-the-riemann-map|리만 사상의 극값 성질]]의 어느 가정이 빠졌는가?
:::

:::solution
**(1)** $h$는 유계이므로 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)에 의해 $G$에서 $h$와 같은 정칙함수 $\widetilde{h} : \mathbb{D} \to \mathbb{C}$가 있다. $G$에서 $|\widetilde{h}(z)| < 1$이고 $\widetilde{h}$는 $0$에서 연속이므로 $|\widetilde{h}(0)| \le 1$이다. $|\widetilde{h}(0)| = 1$이라면 $\mathbb{D}$의 모든 $z$에서 $|\widetilde{h}(z)| \le |\widetilde{h}(0)|$이므로 [[maximum-modulus-principle|최대 절댓값 원리]]의 (2)에 의해 $\widetilde{h}$는 상수이고 $|h(p)| = 1$이 되어 $h(p) \in \mathbb{D}$에 어긋난다. 따라서 $|\widetilde{h}(0)| < 1$이고 $\widetilde{h}$의 모든 값은 $\mathbb{D}$에 속한다.

**(2)** $p$에서 $\widetilde{h}'(p) = h'(p)$이다. [[schwarz-pick-theorem|슈바르츠–픽 정리]]의 (2)에 의해
$$
|h'(p)| \le \frac{1 - |h(p)|^2}{1 - |p|^2} \le \frac{1}{1 - |p|^2}
$$
이다. $h = \varphi_p|_G$이면 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]]의 (1)에 의해 $h'(p) = 1/(1 - |p|^2)$이므로 등식이 된다.

**(3)** $h$에서 등식이 된다고 하자. 위의 두 부등식이 모두 등식이므로 슈바르츠–픽 정리의 (2)가 점 $p$에서 등식이고, 그 정리의 (3)에 의해 $\widetilde{h} \in \operatorname{Bih}(\mathbb{D})$이다. $\widetilde{h}$는 $\mathbb{D}$의 전단사이므로 값 $\widetilde{h}(0) \in \mathbb{D}$를 $0$에서만 갖고, $h$는 $\widetilde{h}(0)$을 값으로 갖지 않는다. 곧 $h : G \to \mathbb{D}$는 전사가 아니다.

극값 성질의 (1)은 $\mathbb{C}$ 전체가 아닌 단일연결 영역 $U$에서, $|h'(p)|$가 가장 큰 $h : U \to \mathbb{D}$가 쌍정칙 함수라고 말한다. $G$는 $\mathbb{C}$ 전체가 아닌 영역이지만 단일연결이 아니다([[simply-connected-regions-examples|단일연결 영역의 예]]의 (4)의 (ii)). 빠진 가정은 단일연결이다. $G$에서도 $|h'(p)|$가 가장 큰 함수는 있지만 그 함수는 $\mathbb{D}$를 채우지 못한다.
:::
