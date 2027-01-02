---
title: 구간의 헬름홀츠 방정식
title_en: The Helmholtz Equation on an Interval
aliases: [구간 위의 헬름홀츠 방정식, 1차원 헬름홀츠 방정식, 한 변수의 헬름홀츠 방정식, one-dimensional Helmholtz equation, Helmholtz two-point boundary value problem]
kind: theorem
field: partial-differential-equations
msc: ["34B05", "35J05", "34B27"]
level: grad
summary: 구간에서 헬름홀츠 방정식을 세 가지 끝 조건으로 푼다. 양 끝을 0 으로 묶으면 파수가 원주율의 자연수배일 때 해가 없거나 하나가 아니고, 한끝이라도 물결을 내보내는 조건이면 모든 파수에서 해가 하나이다. 해의 크기를 파수로 어림한다.
requires: [time-harmonic-waves, fundamental-solution-of-the-helmholtz-equation, green-function-of-a-dirichlet-problem, dirichlet-eigenvalues-of-a-bounded-open-set, complex-l2-and-sobolev-spaces, orthonormal-basis-of-a-hilbert-space]
proof: full
sources:
  - ref: zhu-burman-wu-cip-helmholtz
    loc: "2.1절, 식 (1)–(3) (p.3), 식 (4)–(6), Lemma 2.1, 식 (7)–(9), Remark 2.1 (p.4)"
    checked: original
    note: "한끝이 0 이고 다른 끝이 물결을 내보내는 문제 (1)–(3)과 그 그린 함수 (4)–(5), 해의 식 (6), 세 어림 (7)–(9)가 (4)의 것이다. 출처는 Lemma 2.1 의 증명을 Douglas 등의 논문에 맡기고, 오른쪽 끝의 조건의 부호를 바꾼 문제에도 같은 결과가 성립한다고 적는다(Remark 2.1). (4)의 증명은 이 사이트에서 썼다."
  - ref: gander-zhang-helmholtz-finite-differences
    loc: "2.1절 식 (1)과 그 뒤의 설명 p.3"
    checked: original
    note: "양 끝의 값이 주어진 문제는 k/π 가 정수가 아닐 때 잘 놓인다고 적고, 오른쪽을 사인 급수로 펼치면 해의 계수가 k² − ξ² 으로 나눈 것이 된다고 적는다. (1)의 조건 sin k ≠ 0 과 같고, (5)는 그 나누는 수의 크기를 잰 것이다. 출처의 방정식은 u″ + k²u = f 이므로 f 의 부호가 반대이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.1.1절 식 (587)–(589) p.185, 식 (594)–(596) pp.186–187"
    checked: original
    note: "직선 전체에서 오른쪽과 왼쪽으로 나가는 조건을 주어 그린 함수 (i/2k)exp(ik|x − ξ|) 를 얻는다. f 가 [0, 1] 밖에서 0 이면 (3)의 식과 같다. 두 해 (589)의 아래 부호의 것은 반례 '부호를 바꾼 조건은 들어오는 물결을 고른다'의 답이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $1$이고 $k > 0$이다. $f : [0, 1] \to \mathbb{C}$는 연속이고, $u : [0, 1] \to \mathbb{C}$가 두 번 연속미분가능하다는 말은 [[green-function-of-a-dirichlet-problem|디리클레 경계값 문제의 그린 함수]]의 뜻으로 쓴다. 구간 $[0, 1]$에서 방정식
$$
-u'' - k^2u = f \qquad (\mathrm{H})
$$
를 만족하는 두 번 연속미분가능한 $u$를 찾는다. $\lVert g \rVert^2 = \int_0^1 |g|^2$으로 쓴다.

다음이 성립한다.

1. (**양 끝이 0**) $u(0) = u(1) = 0$이라는 조건을 붙인다.
   - (i) $\sin k \ne 0$이면 해는 정확히 하나이고 $u(x) = \int_0^1 G(x, y)f(y)\,dy$이다. 여기서
     $$
     \begin{aligned}
     &G(x, y) = \frac{\sin(k\min\{x, y\})}{k\sin k} \\
     &\quad \cdot \sin(k(1 - \max\{x, y\}))
     \end{aligned}
     $$
     이다.
   - (ii) $k = m\pi$이고 $m$이 자연수이면, 해가 있는 것은 정확히 $\int_0^1 f(y)\sin(m\pi y)\,dy = 0$일 때이다. 그때 해 전체는 한 해에 $\sin(m\pi x)$의 상수배를 더한 것 전체이다.
2. (양 끝이 0 이고 $f = 1$) $\cos\frac{k}{2} \ne 0$이면
   $$
   u(x) = \frac{1}{k^2}\left(\frac{\cos\bigl(k(x - \frac12)\bigr)}{\cos\frac{k}{2}} - 1\right)
   $$
   은 $f = 1$, $u(0) = u(1) = 0$인 해이다. $k$가 $\pi$의 홀수배이면 이 문제에 해가 없다.
3. (**양 끝에서 내보내기**) $u'(0) = -iku(0)$, $u'(1) = iku(1)$인 해는 모든 $k > 0$에서 정확히 하나이고
   $$
   u(x) = \int_0^1 \frac{i}{2k}\,e^{ik|x - y|}f(y)\,dy
   $$
   이다.
4. (**한끝은 0, 한끝은 내보내기**) $u(0) = 0$, $u'(1) = iku(1)$인 해는 모든 $k > 0$에서 정확히 하나이고, $u(x) = \int_0^1 G_+(x, y)f(y)\,dy$,
   $$
   \begin{aligned}
   &G_+(x, y) = \frac1k\sin(k\min\{x, y\}) \\
   &\quad \cdot e^{ik\max\{x, y\}}
   \end{aligned}
   $$
   이다. 모든 $x$에서 $|u(x)| \le k^{-1}\int_0^1|f|$, $|u'(x)| \le \int_0^1|f|$이고
   $$
   \begin{aligned}
   \lVert u \rVert &\le k^{-1}\lVert f \rVert, \quad \lVert u' \rVert \le \lVert f \rVert, \\
   \lVert u'' \rVert &\le (1 + k)\lVert f \rVert
   \end{aligned}
   $$
   이다.
5. (**공명에 가까울 때의 크기**) (1)의 (i)에서 $d = \min_{m \in \mathbb{N}}|m^2\pi^2 - k^2|$로 두면 $d > 0$이고 $\lVert u \rVert \le d^{-1}\lVert f \rVert$이다. 이 최솟값을 주는 $m$에 대하여 $f(x) = \sin(m\pi x)$이면 등호가 성립한다.
:::

:::english
The space dimension is $1$ and $k > 0$. Let $f : [0, 1] \to \mathbb{C}$ be continuous. We look for twice continuously differentiable $u : [0, 1] \to \mathbb{C}$ with
$$
-u'' - k^2u = f \qquad (\mathrm{H})
$$
on $[0, 1]$, and write $\lVert g \rVert^2 = \int_0^1|g|^2$.

1. (**Both ends zero**) Impose $u(0) = u(1) = 0$.
   - (i) If $\sin k \ne 0$, there is exactly one solution, $u(x) = \int_0^1 G(x, y)f(y)\,dy$ with $k\sin k \cdot G(x, y) = \sin(k\min\{x, y\}) \cdot \sin(k(1 - \max\{x, y\}))$.
   - (ii) If $k = m\pi$ with $m$ a natural number, a solution exists exactly when $\int_0^1 f(y)\sin(m\pi y)\,dy = 0$, and then all solutions are obtained from one of them by adding multiples of $\sin(m\pi x)$.
2. (Both ends zero, $f = 1$) If $\cos\frac k2 \ne 0$, then $u(x) = k^{-2}\bigl(\cos(k(x - \frac12))/\cos\frac k2 - 1\bigr)$ is a solution with $f = 1$ and $u(0) = u(1) = 0$. If $k$ is an odd multiple of $\pi$, this problem has no solution.
3. (**Radiating at both ends**) For every $k > 0$ there is exactly one solution with $u'(0) = -iku(0)$ and $u'(1) = iku(1)$, namely $u(x) = \int_0^1 \frac{i}{2k}e^{ik|x - y|}f(y)\,dy$.
4. (**One end zero, one end radiating**) For every $k > 0$ there is exactly one solution with $u(0) = 0$ and $u'(1) = iku(1)$, namely $u(x) = \int_0^1 G_+(x, y)f(y)\,dy$ with $G_+(x, y) = k^{-1}\sin(k\min\{x, y\})\,e^{ik\max\{x, y\}}$. For all $x$ we have $|u(x)| \le k^{-1}\int_0^1|f|$ and $|u'(x)| \le \int_0^1|f|$, and $\lVert u \rVert \le k^{-1}\lVert f \rVert$, $\lVert u' \rVert \le \lVert f \rVert$, $\lVert u'' \rVert \le (1 + k)\lVert f \rVert$.
5. (**Size near resonance**) In (1)(i) put $d = \min_{m \in \mathbb{N}}|m^2\pi^2 - k^2|$. Then $d > 0$ and $\lVert u \rVert \le d^{-1}\lVert f \rVert$, with equality for $f(x) = \sin(m\pi x)$ when $m$ attains the minimum.
:::

## 직관

길이가 $1$인 관 안의 공기를 일정한 진동수로 흔든다고 합시다. $f$는 흔드는 힘이 관의 어디에 얼마나 있는지를 적은 것이고, $u$는 그 결과로 생긴 떨림의 세기와 박자입니다.

양 끝에서 압력이 $0$으로 묶여 있으면 물결은 끝에 닿을 때마다 모두 되돌아옵니다. 관이 저절로 내는 음과 흔드는 박자가 맞으면 되돌아온 물결이 계속 겹쳐 쌓이고, 가만히 되풀이되는 떨림으로는 버틸 수 없습니다. 이것이 $k = m\pi$에서 생기는 일입니다. 정확히 맞지 않고 가깝기만 해도 떨림이 커지는데, 얼마나 커지는지를 (5)가 적습니다.

끝이 물결을 내보내는 조건이면 이야기가 다릅니다. $u'(1) = iku(1)$은 오른쪽 끝에 $e^{ikx}$ 꼴의 물결만 있다는 말이고, 이것은 오른쪽으로 나가는 물결입니다. 관이 그 너머로 끝없이 이어진 것과 같습니다. 에너지가 새어 나가므로 쌓일 수 없고, 한끝만 그래도 공명이 없습니다. (3)의 핵 $\frac{i}{2k}e^{ik|x - y|}$는 [[fundamental-solution-of-the-helmholtz-equation|헬름홀츠 방정식의 기본해]]의 1차원 꼴입니다. $y$에 놓인 점 하나가 양쪽으로 내보내는 물결입니다.

:::figure{name="helmholtz-equation-on-an-interval" alt="위 그림은 파수 2.8에서 양 끝이 0인 해로, 가운데가 불룩한 곡선이다. 아래 그림은 파수에 따른 해의 크기를 로그 눈금으로 그린 것으로, 원주율의 자연수배마다 뾰족하게 치솟는다. 양 끝에서 내보내는 해의 크기는 치솟는 곳 없이 줄어든다."}
힘이 $f(x) = 1 + b(2x - 1)$일 때입니다. $k$를 $\pi$의 자연수배에 가까이 가져가면 양 끝이 $0$인 해가 커집니다(위 그림의 세로 눈금이 함께 바뀝니다). 점선은 (5)의 상계 $d^{-1}\lVert f \rVert$입니다. $b = 0$이면 $2\pi$와 $4\pi$에서는 커지지 않는데, $f = 1$이 (1)의 (ii)의 조건을 만족하기 때문입니다. 초록 선은 같은 힘에 (3)의 조건을 준 해의 크기 $\lVert u \rVert$로, 적분을 수치로 계산했습니다.
:::

## 증명

:::idea
(1)은 이미 배운 그린 함수의 정리에 $q = -k^2$을 넣은 것이다. (3)과 (4)는 적은 식을 두 번 미분하여 확인하고, 해가 하나라는 것은 $f = 0$일 때의 해 $\alpha e^{ikx} + \beta e^{-ikx}$를 두 끝 조건에 넣어 본다. (4)의 어림은 핵의 크기에서 나온다. (5)는 사인으로 펼쳐 계수마다 나눗셈으로 바꾼다.
:::

:::hint[1]
(3)의 적분을 $y < x$인 부분과 $y > x$인 부분으로 나누면 각각 $x$만의 함수와 적분의 곱이 된다.
:::

:::hint[2]
(5)에서 $u$와 $\sin(m\pi x)$의 내적을 $f$와 $\sin(m\pi x)$의 내적으로 나타내어 보라.
:::

:::proof
**준비.** $f = 0$인 (H)의 해는 $\alpha e^{ikx} + \beta e^{-ikx}$($\alpha, \beta \in \mathbb{C}$) 전체이다. 실제로 이것들은 해이고, $u(0) = \alpha + \beta$, $u'(0) = ik(\alpha - \beta)$는 어떤 두 복소수로도 맞출 수 있으며, 디리클레 경계값 문제의 그린 함수의 (4)의 (i)에 의해 $u(0)$과 $u'(0)$이 해를 하나로 정한다.

**1의 증명.** 그 항목의 $\mathsf{A}_q$를 $[a, b] = [0, 1]$, $q = -k^2$으로 쓴다. 그 (5)의 두 함수는 $h_a(x) = k^{-1}\sin kx$, $h_b(x) = k^{-1}\sin(k(1 - x))$이고 $h_a(1) = k^{-1}\sin k$이다. $\sin k \ne 0$이면 $\mathsf{A}_q$는 디리클레 조건에서 단사이고 그린 함수는
$$
\begin{aligned}
&\frac{k}{\sin k}\cdot\frac{\sin(k\min\{x, y\})}{k} \\
&\quad \cdot \frac{\sin(k(1 - \max\{x, y\}))}{k}
\end{aligned}
$$
곧 $G(x, y)$이다. 그 (7)의 (i)이 (i)이다. $k = m\pi$이면 $h_a(1) = 0$이므로 단사가 아니고, $h_a$는 $\sin(m\pi x)$의 $0$이 아닌 상수배이므로 그 (9)가 (ii)이다.

**2의 증명.** 적은 $u$는 $u'' = -k^2(u + k^{-2})$이므로 $-u'' - k^2u = 1$이고, $x = 0$과 $x = 1$에서 $\cos(k(x - \frac12)) = \cos\frac k2$이므로 $u = 0$이다. $k = m\pi$이고 $m$이 홀수이면
$$
\begin{aligned}
\int_0^1 \sin(m\pi y)\,dy &= \frac{1 - \cos m\pi}{m\pi} \\
&= \frac{2}{m\pi} \ne 0
\end{aligned}
$$
이므로 (1)의 (ii)에 의해 해가 없다.

**3의 증명.** $A(x) = \int_0^x e^{-iky}f(y)\,dy$, $B(x) = \int_x^1 e^{iky}f(y)\,dy$라 하면 적은 식은
$$
u(x) = \frac{i}{2k}\bigl(e^{ikx}A(x) + e^{-ikx}B(x)\bigr)
$$
이다. $A' = e^{-ikx}f$, $B' = -e^{ikx}f$이므로 미분하면 $f$를 포함하는 두 항이 지워져
$$
u'(x) = -\frac12\bigl(e^{ikx}A(x) - e^{-ikx}B(x)\bigr)
$$
이고, 한 번 더 미분하면
$$
\begin{aligned}
&u''(x) \\
&= -\frac{ik}{2}\bigl(e^{ikx}A(x) + e^{-ikx}B(x)\bigr) \\
&\quad - \frac12\bigl(f(x) + f(x)\bigr) \\
&= -k^2u(x) - f(x)
\end{aligned}
$$
이다. 곧 (H)가 성립한다. $A(0) = 0$이므로 $u'(0) = \frac12B(0) = -iku(0)$이고, $B(1) = 0$이므로 $u'(1) = -\frac12e^{ik}A(1) = iku(1)$이다.

두 해의 차는 $f = 0$인 해 $\alpha e^{ikx} + \beta e^{-ikx}$이다. $u'(0) + iku(0) = 2ik\alpha$이고 $u'(1) - iku(1) = -2ik\beta e^{-ik}$이므로 두 조건에서 $\alpha = \beta = 0$이다.

**4의 증명.** $A(x) = \int_0^x \sin(ky)f(y)\,dy$, $B(x) = \int_x^1 e^{iky}f(y)\,dy$라 하면 적은 식은
$$
ku(x) = e^{ikx}A(x) + \sin(kx)B(x)
$$
이다. $A' = \sin(kx)f$, $B' = -e^{ikx}f$이므로
$$
u'(x) = ie^{ikx}A(x) + \cos(kx)B(x)
$$
이고
$$
\begin{aligned}
&u''(x) \\
&= -k\bigl(e^{ikx}A(x) + \sin(kx)B(x)\bigr) \\
&\quad - e^{ikx}\bigl(\cos kx - i\sin kx\bigr)f(x) \\
&= -k^2u(x) - f(x)
\end{aligned}
$$
이다. $A(0) = 0$이므로 $u(0) = 0$이고, $B(1) = 0$이므로 $u'(1) = ie^{ik}A(1) = iku(1)$이다. $f = 0$이고 $u(0) = 0$인 해는 $\alpha\sin kx$이며, $u'(1) - iku(1) = \alpha k(\cos k - i\sin k) = \alpha ke^{-ik}$이므로 둘째 조건에서 $\alpha = 0$이다. 그러므로 해는 하나이다.

$|G_+(x, y)| \le k^{-1}$이므로 $|u(x)| \le k^{-1}\int_0^1|f|$이다. $u'(x)$의 식에서 $|\sin ky|$, $|\cos kx|$, $|e^{iky}|$는 $1$ 이하이므로 $|u'(x)| \le \int_0^x|f| + \int_x^1|f| = \int_0^1|f|$이다. 구간의 길이가 $1$이므로 코시–슈바르츠 부등식에 의해 $\int_0^1|f| \le \lVert f \rVert$이고, 앞의 두 어림을 제곱하여 적분하면 $\lVert u \rVert \le k^{-1}\lVert f \rVert$, $\lVert u' \rVert \le \lVert f \rVert$이다. 마지막으로 $u'' = -f - k^2u$에서 $\lVert u'' \rVert \le \lVert f \rVert + k^2 \cdot k^{-1}\lVert f \rVert$이다.

**5의 증명.** $|m^2\pi^2 - k^2|$은 $m$이 커질 때 한없이 커지므로 최솟값이 있고, $\sin k \ne 0$이면 $k$는 $\pi$의 자연수배가 아니므로 $d > 0$이다. $s_m(x) = \sqrt2\sin(m\pi x)$라 하자. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)을 $n = 1$, $\ell_1 = 1$로 쓰면 $s_m$이 주는 원소들은 $\mathbf{L}^2((0, 1))$의 정규직교 기저이고, [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (1)의 (ii)에 의해 $\mathbf{L}^2((0, 1); \mathbb{C})$의 정규직교 기저이기도 하다. 디리클레 경계값 문제의 그린 함수의 (2)의 (ii)를 $q = 0$으로 쓰면
$$
\begin{aligned}
\int_0^1 (-u'')s_m &= \int_0^1 u\,(-s_m'') \\
&= m^2\pi^2\int_0^1 us_m
\end{aligned}
$$
이므로 (H)에 $s_m$을 곱해 적분하면
$$
(m^2\pi^2 - k^2)\int_0^1 us_m = \int_0^1 fs_m
$$
이다. 파스발 등식([[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1))에 의해
$$
\begin{aligned}
\lVert u \rVert^2 &= \sum_{m=1}^\infty\frac{\bigl|\int_0^1 fs_m\bigr|^2}{(m^2\pi^2 - k^2)^2} \\
&\le \frac{1}{d^2}\sum_{m=1}^\infty\Bigl|\int_0^1 fs_m\Bigr|^2 = \frac{\lVert f \rVert^2}{d^2}
\end{aligned}
$$
이다. $f(x) = \sin(m\pi x)$이면 $u = (m^2\pi^2 - k^2)^{-1}f$가 해이므로 $|m^2\pi^2 - k^2| = d$일 때 등호가 성립한다.
:::

## 예시와 반례

:::example[파수에 따라 달라지는 가운데의 값]
(2)에서 $x = \frac12$을 넣으면 $u(\frac12) = k^{-2}\bigl(\frac{1}{\cos(k/2)} - 1\bigr)$입니다. $k = 3.1$이면 약 $4.900$이고 $k = 10$이면 약 $0.02525$입니다. 똑같은 힘인데 떨림의 크기가 약 $200$배 차이 납니다. $3.1$은 첫 공명 $\pi = 3.14159\ldots$에 가깝기 때문입니다. 이때 (5)의 수는 $d = \pi^2 - 3.1^2 \approx 0.2596$이고, $\lVert f \rVert = 1$이므로 $\lVert u \rVert \le 3.852$입니다. 한편 $k$가 $0$으로 가면 $u(x)$는 $-u'' = 1$의 해 $\frac12x(1 - x)$로 가고 가운데의 값은 $\frac18$이 됩니다.
:::

:::example[공명인데도 풀리는 힘]
$k = 2\pi$는 (1)의 (ii)의 $m = 2$입니다. $\int_0^1 \sin(2\pi y)\,dy = 0$이므로 $f = 1$이면 해가 있습니다. $\cos\pi = -1 \ne 0$이므로 (2)의 식이 그 하나를 주고, $\sin(2\pi x)$를 얼마든지 더해도 해입니다. 고르게 미는 힘은 관의 가운데를 중심으로 서로 반대로 움직이는 떨림에 모두 합해 아무 일도 하지 않습니다. 그래서 박자가 맞아도 그 떨림을 키우지 못합니다.
:::

:::counterexample[양 끝이 0 이면 (4)의 어림은 깨진다]
(4)의 $\lVert u \rVert \le k^{-1}\lVert f \rVert$가 (1)의 문제에서도 성립한다고 해 봅시다. $f(x) = \sin(\pi x)$이면 (5)에 의해 $\lVert u \rVert = |\pi^2 - k^2|^{-1}\lVert f \rVert$이므로 $|\pi^2 - k^2| \ge k$여야 합니다. $k = 3.1$에서는 왼쪽이 $0.26$쯤이므로 거짓입니다. $k$가 $\pi$에 다가가면 비율 $\lVert u \rVert/\lVert f \rVert$는 한없이 커집니다. 끝으로 새어 나가는 에너지가 없기 때문입니다.
:::

:::counterexample[부호를 바꾼 조건은 들어오는 물결을 고른다]
(3)에서 두 조건의 부호를 바꾸어 $u'(0) = iku(0)$, $u'(1) = -iku(1)$로 적으면 해는 여전히 하나이지만 (3)의 식이 아닙니다. 식의 $i$를 모두 $-i$로 바꾼 $\int_0^1 \frac{-i}{2k}e^{-ik|x - y|}f(y)\,dy$가 답입니다. $f = 1$, $k = \frac{\pi}{2}$이고 $x = 0$이면 (3)의 식은 $\frac{2(-1 + i)}{\pi^2}$을, 바꾼 식은 그 켤레 $\frac{2(-1 - i)}{\pi^2}$을 줍니다. 부호를 잘못 적은 조건은 오류를 알리지 않고 다른 답을 줍니다.
:::

## 확인 질문

:::check[양 끝이 0 인 문제에 k = π 를 넣으면 f 가 무엇이든 해가 없는가?]
아닙니다. $\int_0^1 f(y)\sin(\pi y)\,dy = 0$인 $f$에는 해가 있습니다. 예를 들어 $f(x) = \sin(2\pi x)$이면 $u = \frac{1}{4\pi^2 - \pi^2}\sin(2\pi x)$가 해입니다. 다만 그때는 $\sin(\pi x)$의 상수배를 더한 것도 모두 해이므로 하나뿐이지 않습니다.
:::

:::check[(4)의 문제에서 해가 하나뿐이라는 것은 에너지로 어떻게 설명하는가?]
$f = 0$이라 하고 (H)에 $\overline{u}$를 곱해 적분하면 $\int_0^1|u'|^2 - k^2\int_0^1|u|^2 = u'(1)\overline{u(1)} = ik|u(1)|^2$입니다. 왼쪽은 실수이고 오른쪽은 순허수이므로 $u(1) = 0$이고, 그러면 $u'(1) = 0$입니다. 한 점에서 값과 도함수가 모두 $0$이므로 $u = 0$입니다. 오른쪽 끝으로 나가는 에너지가 $0$이어야 한다는 말입니다.
:::
