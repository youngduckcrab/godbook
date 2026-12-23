---
written_by: Claude
status: reviewed
sources:
  - ref: beck-first-course-complex-analysis
    loc: "3장 연습문제, source/exercises-chap3.ptx:354–360 — 문제 '두 원과 그 사이의 영역의 상'과 같은 종류(출처는 단위 원판을 x + y > 0 인 반평면으로 보내는 뫼비우스 변환을 찾게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "3장 연습문제, source/exercises-chap3.ptx:398–422 — 문제 '두 원과 그 사이의 영역의 상'과 같은 종류(출처는 단위원을 직선 x + y = 0 으로 보내는 뫼비우스 변환을 찾게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "3장 연습문제, source/exercises-chap3.ptx:48–58 — 문제 '되풀이해서 합성하기'와 '두 번 하면 제자리인 변환'이 쓰는 고정점의 개수(출처는 항등함수가 아닌 뫼비우스 변환의 고정점이 많아야 둘임을 보이게 한다)"
  - ref: beck-first-course-complex-analysis
    loc: "3장 연습문제, source/exercises-chap3.ptx:433–443 — 문제 '네 점을 네 점으로 옮기기'의 (2)와 같은 주제(출처는 z 가 세 점을 지나는 원 위에 있는 것을 교차비가 실수나 무한대인 것으로 판정하게 한다)"
added: 2026-12-23
---

:::exercise[확장된 복소평면의 거리 계산]
[[extended-complex-plane|확장된 복소평면]]의 거리 $d_{\mathbb{P}}$에 대하여 다음에 답하라.

1. $d_{\mathbb{P}}(\jmath(1), \jmath(i))$와 $d_{\mathbb{P}}(\jmath(3), [1 : 0])$을 구하라.
2. $d_{\mathbb{P}}(\jmath(3), P) = 1$인 점 $P$를 모두 구하고, $\operatorname{Sph}(P)$와 $\operatorname{Sph}(\jmath(3))$의 관계를 말하라.
3. $d_{\mathbb{P}}(\jmath(z), [1 : 0]) = \tfrac35$인 복소수 $z$를 모두 구하고, 그때 $\operatorname{Sph}(\jmath(z))$의 셋째 좌표를 구하라.
:::

:::solution
**(1)** 확장된 복소평면의 (3)에 의해
$$
\begin{aligned}
d_{\mathbb{P}}(\jmath(1), \jmath(i)) &= \frac{|1 - i|}{\sqrt{2}\sqrt{2}} = \frac{\sqrt{2}}{2}, \\
d_{\mathbb{P}}(\jmath(3), [1 : 0]) &= \frac{1}{\sqrt{10}}
\end{aligned}
$$
이다.

**(2)** 확장된 복소평면의 (2)를 $[w_1 : w_2] = [3 : 1]$로 쓰면 그런 점은 $P = [-1 : 3] = \jmath(-1/3)$ 하나이다. [[stereographic-projection|입체사영]]의 (4)에 의해 $\operatorname{Sph}(P) = -\operatorname{Sph}(\jmath(3))$이다. 곧 두 점은 구면 위에서 서로 맞은편에 있다. 좌표로는 $\bigl(\tfrac35, 0, \tfrac45\bigr)$과 $\bigl(-\tfrac35, 0, -\tfrac45\bigr)$이다.

**(3)** 확장된 복소평면의 (3)에 의해 조건은 $\sqrt{1 + |z|^2} = \tfrac53$, 곧 $|z|^2 = \tfrac{16}{9}$이다. 그런 $z$는 $|z| = \tfrac43$인 복소수 전체이다. 입체사영의 (2)에 의해 셋째 좌표는
$$
1 - \frac{2}{|z|^2 + 1} = 1 - \frac{18}{25} = \frac{7}{25}
$$
이다.
:::

:::exercise[네 점을 네 점으로 옮기기]
1. 교차비 $(\jmath(0), \jmath(1); \jmath(2), \jmath(3))$을 구하고, $(\jmath(1), \jmath(i); \jmath(-1), \jmath(w))$가 이것과 같은 복소수 $w$를 구하라.
2. (1)의 $w$에 대하여 $|w| = 1$임을 계산으로 확인하고, 그럴 수밖에 없는 까닭을 말하라.
3. $\jmath(0)$, $\jmath(1)$, $\jmath(2)$를 차례로 $\jmath(1)$, $\jmath(i)$, $\jmath(-1)$로 보내는 뫼비우스 변환을 구하고, $\jmath(3)$의 상을 구하라.
:::

:::solution
**(1)** [[cross-ratio|교차비]]의 (3)의 (i)에 의해 첫 교차비는
$$
\jmath\left(\frac{(2 - 0)(3 - 1)}{(2 - 1)(3 - 0)}\right) = \jmath\left(\frac43\right)
$$
이다. 둘째 교차비가 이것과 같으면 교차비의 (2)에 의해 네 점은 서로 다르다. 따라서 $w \ne 1$이고 조건은
$$
\begin{aligned}
\frac43 &= \frac{(-1 - 1)(w - i)}{(-1 - i)(w - 1)} \\
&= \frac{2(w - i)}{(1 + i)(w - 1)}
\end{aligned}
$$
이다. 정리하면 $3(w - i) = 2(1 + i)(w - 1)$, 곧 $(1 - 2i)w = -2 + i$이므로
$$
\begin{aligned}
w &= \frac{-2 + i}{1 - 2i} = \frac{(-2 + i)(1 + 2i)}{5} \\
&= -\frac{4 + 3i}{5}
\end{aligned}
$$
이다. 거꾸로 이 $w$는 $1$이 아니고 위의 식을 만족한다.

**(2)** $|w|^2 = \dfrac{16 + 9}{25} = 1$이다. 까닭은 이렇다. 네 점 $\jmath(1)$, $\jmath(i)$, $\jmath(-1)$, $\jmath(w)$의 교차비가 실수 $\tfrac43$에서 온 점이므로, [[moebius-transformations-preserve-circles|뫼비우스 변환은 원을 원으로 보낸다]]의 (5)에 의해 네 점은 $\mathbb{P}^1(\mathbb{C})$의 한 원 위에 있다. 같은 항목의 (3)에 의해 $\jmath(1)$, $\jmath(i)$, $\jmath(-1)$을 품는 원은 $\jmath(\mathbb{T})$ 하나이므로 $w \in \mathbb{T}$이다.

**(3)** 그런 변환은 [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (2)에 의해 정확히 하나 있다. $0$을 $1$로 보내므로 $f(z) = \dfrac{az + b}{cz + b}$ 꼴로 찾는다. $f(1) = i$, $f(2) = -1$에서
$$
\begin{gathered}
a + b = i(c + b), \\
2a + b = -(2c + b)
\end{gathered}
$$
이다. 둘째 식에서 $a = -b - c$이고, 첫째 식에 넣으면 $(1 + i)c = -ib$이다. $b = 2$로 두면 $c = -1 - i$, $a = -1 + i$이므로
$$
f(z) = \frac{(-1 + i)z + 2}{-(1 + i)z + 2}
$$
이다. 행렬식은 $2(-1 + i) + 2(1 + i) = 4i \ne 0$이고 세 값이 맞는다. $\jmath(3)$의 상은
$$
\begin{aligned}
f(3) &= \frac{-1 + 3i}{-1 - 3i} = \frac{(1 - 3i)^2}{10} \\
&= -\frac{4 + 3i}{5}
\end{aligned}
$$
의 $\jmath$에서의 값이다. 이것이 (1)의 $w$와 같은 것은 교차비의 (4)가 말하는 그대로이다.
:::

:::exercise[두 원과 그 사이의 영역의 상]
$z \ne i$에서의 값이 $f(z) = \dfrac{z + 1}{z - i}$인 함수를 생각하자.

1. $z \ne i$이고 $w = f(z)$이면 $w \ne 1$이고 $z = \dfrac{iw + 1}{w - 1}$임을 보여라.
2. $\mathbb{D}$의 상과 $\mathbb{T} - \{i\}$의 상을 구하라.
3. $\{z \in \mathbb{C} : \operatorname{Im} z < 0\}$의 상과 $\iota(\mathbb{R})$의 상을 구하라.
4. $\mathbb{D}$의 점 가운데 허수부가 음수인 것 전체의 상을 구하라.
:::

:::solution
**(1)** 행렬 $\begin{pmatrix} 1 & 1 \\ 1 & -i \end{pmatrix}$의 행렬식은 $-1 - i \ne 0$이다. [[moebius-transformation|뫼비우스 변환]]의 (6)에 의해 $f$는 $\mathbb{C} - \{i\}$에서 $\mathbb{C} - \{1\}$로의 전단사이다. $w(z - i) = z + 1$을 $z$에 대해 풀면 $z(w - 1) = iw + 1$이고 $w \ne 1$이므로 식이 나온다.

**(2)** $w \ne 1$이고 $z = \dfrac{iw + 1}{w - 1}$이라 하자. $\operatorname{Re}(iw) = -\operatorname{Im} w$이므로
$$
\begin{aligned}
|iw + 1|^2 &= |w|^2 - 2\operatorname{Im} w + 1, \\
|w - 1|^2 &= |w|^2 - 2\operatorname{Re} w + 1
\end{aligned}
$$
이다. 따라서 $|z| < 1$인 것은 정확히 $\operatorname{Re} w < \operatorname{Im} w$일 때이고, $|z| = 1$인 것은 정확히 $\operatorname{Re} w = \operatorname{Im} w$일 때이다. $w = 1$은 어느 쪽도 만족하지 않는다. 그러므로 $\mathbb{D}$의 상은 반평면 $\{w : \operatorname{Re} w < \operatorname{Im} w\}$이고, $\mathbb{T} - \{i\}$의 상은 직선 $\{w : \operatorname{Re} w = \operatorname{Im} w\}$이다. 예컨대 $f(0) = 1/(-i) = i$는 앞의 반평면에 있다.

**(3)** 같은 $w$와 $z$에서 $\operatorname{Im} z$의 부호는 $\operatorname{Im}\bigl((iw + 1)(\overline{w} - 1)\bigr)$의 부호와 같다. 이것을 전개하면
$$
\begin{aligned}
&\operatorname{Im}\bigl(i|w|^2 - iw + \overline{w} - 1\bigr) \\
&\quad = |w|^2 - \operatorname{Re} w - \operatorname{Im} w \\
&\quad = \left|w - \frac{1 + i}{2}\right|^2 - \frac12
\end{aligned}
$$
이다. 따라서 $\operatorname{Im} z < 0$인 $z$ 전체의 상은 열린 공 $B\bigl(\tfrac{1 + i}{2}, \tfrac{\sqrt{2}}{2}\bigr)$이다. $w = 1$은 중심까지의 거리가 $\tfrac{\sqrt{2}}{2}$여서 이 공에 들지 않는다.

$\iota(\mathbb{R})$의 상은 중심이 $\tfrac{1 + i}{2}$이고 반지름이 $\tfrac{\sqrt{2}}{2}$인 원에서 $1$을 뺀 것이다. 빠진 점은 무한원점의 상이다. 이 변환은 $[1 : 0]$을 $[1 : 1] = \jmath(1)$로 보낸다.

**(4)** $f$는 단사이므로 교집합의 상은 상의 교집합이다. (2)와 (3)에 의해 구하는 상은
$$
\begin{aligned}
\Bigl\{w \in \mathbb{C} :\ &\operatorname{Re} w < \operatorname{Im} w, \\
&\Bigl|w - \frac{1 + i}{2}\Bigr| < \frac{\sqrt{2}}{2}\Bigr\}
\end{aligned}
$$
이다. 직선 $\operatorname{Re} w = \operatorname{Im} w$는 원의 중심을 지나므로 이것도 열린 반원판이다.
:::

:::exercise[되풀이해서 합성하기]
$N = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}$이 정하는 뫼비우스 변환을 $f$라 하고, $f$를 $n$번 합성한 것을 $f^n$으로 쓰자.

1. $f$의 고정점을 모두 구하라.
2. $S = \begin{pmatrix} 1 & -2 \\ 1 & -1 \end{pmatrix}$이 정하는 뫼비우스 변환을 $h$라 하자. $h \circ f \circ h^{-1}$가 모든 복소수 $\omega$에서 $\jmath(\omega)$를 $\jmath\bigl(\tfrac23\omega\bigr)$로 보냄을 보여라.
3. $P \ne \jmath(1)$이면 $n$번째 항이 $f^n(P)$인 점의 열이 $\jmath(2)$로 수렴함을 보여라.
4. 모든 자연수 $n$에서 $f^n(\jmath(0)) \ne [1 : 0]$임을 보여라.
:::

:::solution
**(1)** $[1 : 0]$의 상은 $[4 : 1]$이므로 $[1 : 0]$은 고정점이 아니다. $z$가 복소수이고 $z \ne -1$일 때 $\dfrac{4z - 2}{z + 1} = z$인 것은 정확히 $z^2 - 3z + 2 = 0$, 곧 $z = 1$이거나 $z = 2$일 때이다. $\jmath(-1)$의 상은 $[1 : 0]$이다. 따라서 고정점은 $\jmath(1)$과 $\jmath(2)$이다.

**(2)** 두 행렬의 곱을 계산하면
$$
\begin{aligned}
SN &= \begin{pmatrix} 2 & -4 \\ 3 & -3 \end{pmatrix} \\
&= \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} S
\end{aligned}
$$
이다. $\det S = 1 \ne 0$이므로 $SNS^{-1} = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$이고, [[moebius-transformation|뫼비우스 변환]]의 (2), (1)에 의해 $h \circ f \circ h^{-1}$는 $\jmath(\omega)$를 $\jmath(2\omega/3)$로 보낸다.

**(3)** $h(\jmath(1)) = [-1 : 0] = [1 : 0]$이고 $h$는 단사이다. $P \ne \jmath(1)$이면 $h(P) \ne [1 : 0]$이므로 $h(P) = \jmath(\omega)$인 복소수 $\omega$가 있다. (2)에 의해 모든 자연수 $n$에서
$$
h(f^n(P)) = \jmath\left(\left(\tfrac23\right)^n \omega\right)
$$
이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $\bigl(\tfrac23\bigr)^n\omega$는 $0$으로 수렴하고, [[extended-complex-plane|확장된 복소평면]]의 (4)에 의해 오른쪽은 $\jmath(0)$으로 수렴한다. $h^{-1}$는 연속이고(뫼비우스 변환의 (7)의 (ii)) $h(\jmath(2)) = [0 : 1] = \jmath(0)$이므로, $f^n(P)$는 $\jmath(2)$로 수렴한다.

**(4)** $h(\jmath(0)) = [-2 : -1] = \jmath(2)$이고 $h([1 : 0]) = [1 : 1] = \jmath(1)$이다. $f^n(\jmath(0)) = [1 : 0]$이면 (3)의 식에서 $2\bigl(\tfrac23\bigr)^n = 1$, 곧 $2^{n+1} = 3^n$이다. 왼쪽은 짝수이고 오른쪽은 홀수이므로 그럴 수 없다.

따라서 $0$에서 시작해 $\dfrac{4z - 2}{z + 1}$를 되풀이해 계산하면 분모가 $0$이 되는 일이 없고, 처음 몇 항 $-2$, $10$, $\tfrac{38}{11}$, …이 어지러워 보여도 $2$로 수렴한다.
:::

:::exercise[두 번 하면 제자리인 변환]
$N = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in GL_2(\mathbb{C})$이고, 어떤 복소수 $\lambda$에서도 $N \ne \lambda I_2$라 하자. $N$이 정하는 뫼비우스 변환을 $f$라 하자.

1. $N^2 = (a + d)N - (\det N)I_2$임을 확인하고, $f \circ f$가 항등함수인 것은 정확히 $a + d = 0$일 때임을 보여라.
2. $f \circ f$가 항등함수이면 $f$의 고정점은 정확히 두 개임을 보여라.
3. 뫼비우스 변환 $g$가 서로 다른 두 점 $P$, $Q$에서 $g(P) = Q$, $g(Q) = P$를 만족하면 $g \circ g$가 항등함수임을 보여라.
:::

:::solution
**(1)** 성분을 계산하면
$$
N^2 = \begin{pmatrix} a^2 + bc & (a + d)b \\ (a + d)c & d^2 + bc \end{pmatrix}
$$
이고 $a^2 + bc = (a + d)a - (ad - bc)$, $d^2 + bc = (a + d)d - (ad - bc)$이므로 식이 성립한다.

[[moebius-transformation|뫼비우스 변환]]의 (2), (3)에 의해 $f \circ f$가 항등함수인 것은 정확히 $N^2 = \lambda I_2$인 복소수 $\lambda \ne 0$이 있을 때이다. $a + d = 0$이면 $N^2 = -(\det N)I_2$이고 $\det N \ne 0$이므로 그렇다. 거꾸로 $N^2 = \lambda I_2$인데 $a + d \ne 0$이면 $N = \dfrac{\lambda + \det N}{a + d} I_2$가 되어 가정에 어긋난다.

**(2)** (1)에 의해 $d = -a$이므로
$$
\begin{aligned}
(a - d)^2 + 4bc &= 4(a^2 + bc) \\
&= -4\det N \ne 0
\end{aligned}
$$
이다. $N$은 $I_2$의 상수배가 아니므로 $f$는 항등함수가 아니다. 뫼비우스 변환의 (5)에 의해 고정점은 정확히 두 개이다.

**(3)** [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (4)에 의해 $h(P) = [1 : 0]$, $h(Q) = [0 : 1]$인 뫼비우스 변환 $h$가 있다. $k = h \circ g \circ h^{-1}$는 $[1 : 0]$과 $[0 : 1]$을 맞바꾸는 뫼비우스 변환이다. $k$를 정하는 행렬의 첫째 열은 $(0, 1)$의 상수배이고 둘째 열은 $(1, 0)$의 상수배이므로 두 대각성분이 $0$이다. 이 행렬은 가역이므로 $I_2$의 상수배가 아니고, 대각성분의 합이 $0$이다. (1)에 의해 $k \circ k$는 항등함수이고, 따라서 $g \circ g = h^{-1} \circ (k \circ k) \circ h$도 항등함수이다.
:::

:::exercise[거리를 보존하는 뫼비우스 변환]
$N \in GL_2(\mathbb{C})$라 하자. 다음 두 조건이 같음을 보여라.

- (가) $\mathbb{P}^1(\mathbb{C})$의 모든 점 $P$, $Q$에서 $d_{\mathbb{P}}(NP, NQ) = d_{\mathbb{P}}(P, Q)$이다.
- (나) $N = \mu Q_0$인 복소수 $\mu \ne 0$과 [[unitary-matrix|유니터리 행렬]] $Q_0 \in M_{2 \times 2}(\mathbb{C})$이 있다.

또 $z \ne 1$에서의 값이 $\dfrac{z + 1}{1 - z}$인 함수가 이런 변환에서 온다는 것을 확인하라.
:::

:::solution
$0$이 아닌 $v \in \mathbb{C}^2$에 대하여 $r(v) = \dfrac{\lVert Nv \rVert^2}{\lVert v \rVert^2}$으로 두자. $N$이 가역이므로 $r(v) > 0$이고, $c \ne 0$이면 $r(cv) = r(v)$이다. $P = [v]$, $Q = [w]$이면 [[moebius-transformation|뫼비우스 변환]]의 (7)의 (i)에 의해
$$
\begin{aligned}
&d_{\mathbb{P}}(NP, NQ)^2 \\
&\quad = \frac{|\det N|^2\,|\det(v, w)|^2}{\lVert Nv \rVert^2\,\lVert Nw \rVert^2} \\
&\quad = \frac{|\det N|^2}{r(v)\,r(w)}\,d_{\mathbb{P}}(P, Q)^2
\end{aligned}
$$
이다. $P \ne Q$이면 $d_{\mathbb{P}}(P, Q) \ne 0$이다. 따라서 (가)는 $[v] \ne [w]$인 모든 $v$, $w$에서 $r(v)r(w) = |\det N|^2$이라는 것과 같다.

**(가)이면 (나)이다.** $[v] \ne [w]$이면 $u = v + w$는 $0$이 아니고 $[u]$는 $[v]$와도 $[w]$와도 다르다. 그러므로 $r(v)r(u) = |\det N|^2 = r(w)r(u)$이고 $r(v) = r(w)$이다. $[v] = [w]$일 때도 $r(v) = r(w)$이므로 $r$은 일정한 값을 갖고, 그 값은 $r(v)^2 = |\det N|^2$에서 $|\det N|$이다. $\mu = \sqrt{|\det N|} > 0$, $Q_0 = \mu^{-1}N$으로 두면 모든 $v \in \mathbb{C}^2$에서 $\lVert Q_0v \rVert = \lVert v \rVert$이다($v = 0$이면 분명하다). 유니터리 행렬의 (2)의 (아)에 의해 $Q_0$은 유니터리 행렬이고 $N = \mu Q_0$이다.

**(나)이면 (가)이다.** 유니터리 행렬의 (2)의 (아)에 의해 모든 $v \ne 0$에서 $r(v) = |\mu|^2$이다. 남은 것은 $|\det N| = |\mu|^2$이다. $\det N = \mu^2\det Q_0$이고, $\det(Q_0^*) = \overline{\det Q_0}$이므로 유니터리 행렬의 (6)에 의해 $|\det Q_0|^2 = 1$이다. 따라서 $r(v)r(w) = |\mu|^4 = |\det N|^2$이고 (가)가 성립한다.

**예.** 이 함수는 $N = \begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$에서 온다. $Q_0 = \tfrac{1}{\sqrt{2}}N$의 두 열은 노름이 $1$이고 표준내적이 $\tfrac12(1 \cdot 1 + (-1) \cdot 1) = 0$이므로 유니터리 행렬의 (2)의 (라)에 의해 $Q_0$은 유니터리 행렬이다. 이 변환은 $\jmath(0)$을 $\jmath(1)$로, $\jmath(1)$을 $[1 : 0]$으로 보내므로 $d_{\mathbb{P}}(\jmath(0), \jmath(1)) = d_{\mathbb{P}}(\jmath(1), [1 : 0])$이어야 하고, 실제로 두 값은 모두 $\tfrac{1}{\sqrt{2}}$이다.
:::

:::exercise[점의 자리를 바꾸는 변환]
$P_1$, $P_2$, $P_3$, $P_4$가 $\mathbb{P}^1(\mathbb{C})$의 서로 다른 네 점이라 하자.

1. $P_1$과 $P_2$를 맞바꾸고 동시에 $P_3$과 $P_4$를 맞바꾸는 뫼비우스 변환이 있음을 보여라.
2. $P_1$과 $P_2$를 맞바꾸고 $P_3$과 $P_4$를 각각 고정하는 뫼비우스 변환이 있는 것은 정확히 $(P_1, P_2; P_3, P_4) = \jmath(-1)$일 때임을 보여라.
3. $P_1 = \jmath(1)$, $P_2 = \jmath(4)$, $P_3 = \jmath(2)$일 때 (2)의 변환이 있는 $P_4$와 그 변환을 구하라.
:::

:::solution
**(1)** [[cross-ratio|교차비]]의 (6)에 의해 $(P_2, P_1; P_4, P_3) = (P_1, P_2; P_3, P_4)$이다. 교차비의 (7)을 $Q_1 = P_2$, $Q_2 = P_1$, $Q_3 = P_4$, $Q_4 = P_3$으로 쓰면 그런 변환이 있다.

**(2)** 교차비의 (7)을 $Q_1 = P_2$, $Q_2 = P_1$, $Q_3 = P_3$, $Q_4 = P_4$로 쓰면, 그런 변환이 있는 것은 정확히
$$
(P_1, P_2; P_3, P_4) = (P_2, P_1; P_3, P_4)
$$
일 때이다. 네 점이 서로 다르므로 교차비의 (2)에 의해 왼쪽은 $0$도 $1$도 아닌 복소수 $\lambda$에 대한 $\jmath(\lambda)$이고, 교차비의 (6)에 의해 오른쪽은 $\jmath(1/\lambda)$이다. 둘이 같은 것은 정확히 $\lambda^2 = 1$일 때이고, $\lambda \ne 1$이므로 정확히 $\lambda = -1$일 때이다.

**(3)** 먼저 $P_4 = [1 : 0]$이면 교차비의 (3)의 (ii)에 의해 교차비는 $[2 - 1 : 2 - 4] = \jmath(-1/2)$이므로 조건을 만족하지 않는다. $P_4 = \jmath(w)$이면 조건은
$$
\frac{(2 - 1)(w - 4)}{(2 - 4)(w - 1)} = -1
$$
이고, 정리하면 $w - 4 = 2(w - 1)$, 곧 $w = -2$이다. 변환은 $\begin{pmatrix} 0 & 4 \\ 1 & 0 \end{pmatrix}$이 정하는 것, 곧 $z \ne 0$에서 $\jmath(z)$를 $\jmath(4/z)$로 보내는 것이다. 실제로 $1$과 $4$를 맞바꾸고 $2$와 $-2$를 고정한다. 세 점에서의 값이 정해졌으므로 [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (2)에 의해 변환은 이것 하나이다.
:::
