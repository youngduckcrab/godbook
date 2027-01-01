---
title: 푸리에–베셀 전개
title_en: Fourier–Bessel Expansion
aliases: [푸리에–베셀 급수, 레일리 공식, 베셀 영점의 거듭제곱 합, "Fourier–Bessel series", "Rayleigh sums", "completeness of Fourier–Bessel system"]
kind: theorem
field: special-functions
msc: ["42C10", "33C10"]
level: undergrad
summary: "차수 ν 가 0 이상일 때 ν 차 베셀 함수의 영점으로 만든 함수들이 [0, 1] 위의 제곱적분의 완비화에서 정규직교 기저라는 것을 증명한다. 연속함수의 전개는 제곱평균으로 수렴하고, 그린 핵의 상에 드는 함수의 전개는 고르게 수렴한다. 영점의 거듭제곱의 역수의 합을 구한다."
requires: [bessel-function, zeros-of-bessel-functions, orthogonality-of-bessel-functions, green-kernel-of-the-bessel-operator, square-integral-completion, orthonormal-basis-of-a-hilbert-space, series-of-functions, improper-integral, spectral-theorem-for-compact-self-adjoint-operators, improper-and-riemann-integral, integral-operator-with-continuous-kernel, orthonormal-family, integrals-of-bessel-functions]
proof: full
sources:
  - ref: langowski-nowak-bessel-zeros
    loc: "2절, Theorem 2.1 (p.4); 1절, 식 (1) (p.1); 3절, Theorem 3.2 (p.5); 4절의 두 합 (p.6)"
    checked: original
    note: "Theorem 2.1 은 차수가 −1 보다 클 때의 완비성을 증명 없이 적고 다른 문헌을 가리킨다. (1)은 차수가 0 이상일 때의 그 정리이다. 식 (1)은 (3)의 첫째 합이고, 출처는 지수를 다른 양의 짝수로 바꾼 합도 구할 수 있다고 적는다. Theorem 3.2 는 이 정리와 파스발 항등식에서 영점에 관한 등식을 얻고, 4절은 거기서 (3)의 첫째 합과 둘째 합을 다시 얻는다. (3)의 증명도 파스발 항등식을 쓴다. 이 항목의 완비성은 그린 핵이 주는 콤팩트 작용소의 고유벡터로 보인다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
베셀 함수 $\operatorname{J}_\nu$는 [[bessel-function|베셀 함수]], 영점 $j_{\nu,n}$은 [[zeros-of-bessel-functions|베셀 함수의 영점]], $C([0, 1], \mathbb{R})$의 내적과 함수 $e_{\nu,n}$은 [[orthogonality-of-bessel-functions|베셀 함수의 직교성]], 핵 $\mathsf{k}_\nu$는 [[green-kernel-of-the-bessel-operator|베셀 작용소의 그린 핵]]의 것이다. 힐베르트 공간 $\mathbf{L}^2([0, 1], \mathbb{R})$와 사상 $J$는 [[square-integral-completion|적분 내적을 준 연속함수의 공간의 완비화]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]], 고른 수렴과 함수항 급수는 [[series-of-functions|함수항 급수]]의 것이다.

$\nu \ge 0$인 실수 $\nu$를 고정하고 $e_n = e_{\nu,n}$, $j_n = j_{\nu,n}$으로 쓴다. 연속함수 $f : [0, 1] \to \mathbb{R}$에 대하여 $c_n(f) = \langle f, e_n \rangle = \int_0^1 f(x)\,e_n(x)\,dx$로 둔다.

1. (**완비성**) $\{Je_n : n \in \mathbb{N}\}$은 $\mathbf{L}^2([0, 1], \mathbb{R})$의 정규직교 기저이다. 따라서 $f : [0, 1] \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   &\int_0^1 \Bigl(f(x) \\
   &\qquad - \sum_{n=1}^{N} c_n(f)\,e_n(x)\Bigr)^2\,dx
   \end{aligned}
   $$
   는 $N$이 커질 때 $0$으로 수렴하고, $\int_0^1 f^2 = \sum_{n=1}^{\infty} c_n(f)^2$이다. 모든 $n$에서 $c_n(f) = 0$인 연속함수 $f$는 영함수뿐이다.
2. (**가중치 $x$로 적은 꼴**) $g : [0, 1] \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   a_n &= \frac{2}{\operatorname{J}_{\nu+1}(j_n)^2} \\
   &\quad \cdot \int_0^1 x\,g(x)\operatorname{J}_\nu(j_nx)\,dx
   \end{aligned}
   $$
   에 대하여
   $$
   \begin{aligned}
   &\int_0^1 x\,\Bigl(g(x) \\
   &\qquad - \sum_{n=1}^{N} a_n\operatorname{J}_\nu(j_nx)\Bigr)^2\,dx
   \end{aligned}
   $$
   는 $N$이 커질 때 $0$으로 수렴한다. 여기의 적분은 $(0, 1]$ 위의 [[improper-integral|이상적분]]이다.
3. (**영점의 거듭제곱의 합**)
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \frac{1}{j_n^2} &= \frac{1}{4(\nu + 1)}, \\
   \sum_{n=1}^{\infty} \frac{1}{j_n^4} &= \frac{1}{16(\nu + 1)^2(\nu + 2)}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} \frac{1}{j_n^6} \\
   &\ = \frac{1}{32(\nu + 1)^3(\nu + 2)(\nu + 3)}
   \end{aligned}
   $$
   이다.
4. (**고른 수렴**) $h : [0, 1] \to \mathbb{R}$가 연속이고 $f(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt$이면 $c_n(f) = j_n^{-2}c_n(h)$이고, $c_n(f)\,e_n$의 함수항 급수는 $[0, 1]$ 위에서 $f$로 고르게 수렴하며 모든 $x \in [0, 1]$에서 절대수렴한다. 특히 $0 < x \le 1$인 모든 $x$에서 다음 급수는 절대수렴하고
   $$
   \begin{aligned}
   &x^\nu(1 - x^2) = 8(\nu + 1) \\
   &\qquad \cdot \sum_{n=1}^{\infty} \frac{\operatorname{J}_\nu(j_nx)}{j_n^3\operatorname{J}_{\nu+1}(j_n)}
   \end{aligned}
   $$
   이다.
:::

:::english
The Bessel functions $\operatorname{J}_\nu$, their zeros $j_{\nu,n}$, the inner product on $C([0, 1], \mathbb{R})$ with the functions $e_{\nu,n}$, and the kernel $\mathsf{k}_\nu$ are those of their entries. The Hilbert space $\mathbf{L}^2([0, 1], \mathbb{R})$ with the map $J$, orthonormal bases, and uniform convergence of series of functions are those of their entries.

Fix a real $\nu \ge 0$ and write $e_n = e_{\nu,n}$, $j_n = j_{\nu,n}$. For a continuous $f : [0, 1] \to \mathbb{R}$ put $c_n(f) = \langle f, e_n \rangle = \int_0^1 f(x)\,e_n(x)\,dx$.

1. (**Completeness**) $\{Je_n : n \in \mathbb{N}\}$ is an orthonormal basis of $\mathbf{L}^2([0, 1], \mathbb{R})$. Hence, if $f : [0, 1] \to \mathbb{R}$ is continuous, then
   $$
   \begin{aligned}
   &\int_0^1 \Bigl(f(x) \\
   &\qquad - \sum_{n=1}^{N} c_n(f)\,e_n(x)\Bigr)^2\,dx
   \end{aligned}
   $$
   converges to $0$ as $N$ grows, and $\int_0^1 f^2 = \sum_{n=1}^{\infty} c_n(f)^2$. The only continuous $f$ with $c_n(f) = 0$ for every $n$ is the zero function.
2. (**With the weight $x$**) If $g : [0, 1] \to \mathbb{R}$ is continuous, then with
   $$
   \begin{aligned}
   a_n &= \frac{2}{\operatorname{J}_{\nu+1}(j_n)^2} \\
   &\quad \cdot \int_0^1 x\,g(x)\operatorname{J}_\nu(j_nx)\,dx
   \end{aligned}
   $$
   the numbers
   $$
   \begin{aligned}
   &\int_0^1 x\,\Bigl(g(x) \\
   &\qquad - \sum_{n=1}^{N} a_n\operatorname{J}_\nu(j_nx)\Bigr)^2\,dx
   \end{aligned}
   $$
   converge to $0$ as $N$ grows. These integrals are improper integrals on $(0, 1]$.
3. (**Sums of powers of the zeros**)
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \frac{1}{j_n^2} &= \frac{1}{4(\nu + 1)}, \\
   \sum_{n=1}^{\infty} \frac{1}{j_n^4} &= \frac{1}{16(\nu + 1)^2(\nu + 2)},
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} \frac{1}{j_n^6} \\
   &\ = \frac{1}{32(\nu + 1)^3(\nu + 2)(\nu + 3)} .
   \end{aligned}
   $$
4. (**Uniform convergence**) If $h : [0, 1] \to \mathbb{R}$ is continuous and $f(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,h(t)\,dt$, then $c_n(f) = j_n^{-2}c_n(h)$, and the series of the functions $c_n(f)\,e_n$ converges to $f$ uniformly on $[0, 1]$ and absolutely at every $x \in [0, 1]$. In particular, for every $x$ with $0 < x \le 1$ the following series converges absolutely and
   $$
   \begin{aligned}
   &x^\nu(1 - x^2) = 8(\nu + 1) \\
   &\qquad \cdot \sum_{n=1}^{\infty} \frac{\operatorname{J}_\nu(j_nx)}{j_n^3\operatorname{J}_{\nu+1}(j_n)} .
   \end{aligned}
   $$
:::

## 직관

$[0, 1]$의 연속함수를 $\sin(n\pi x)$들로 전개하는 것이 사인 급수입니다. 이 정리는 사인 자리에 $\sqrt{x}\operatorname{J}_\nu(j_nx)$를 넣어도 같은 이론이 선다는 말이고, $\nu = \frac{1}{2}$이면 사인 급수 그대로입니다. 쓸모는 원판에서 나옵니다. 원판 위의 함수를 각으로 푸리에 전개하면 $m$번째 계수는 반지름의 함수이고, 그것을 나누어 적는 데 알맞은 함수가 $\operatorname{J}_m(j_{m,n}r)$입니다.

직교하는 함수를 무한히 많이 가지고 있다고 해서 모든 함수를 나타낼 수 있는 것은 아닙니다. 하나를 빼도 여전히 직교하고 무한히 많기 때문입니다. 빠진 것이 없다는 것을 보이는 길은, 이 함수들이 핵공간이 $0$인 콤팩트 자기수반작용소의 고유벡터의 **전부**라는 사실입니다.

(3)은 파스발 항등식에 간단한 함수를 넣은 것입니다. 함수의 제곱의 적분은 손으로 구할 수 있고, 계수에는 영점이 들어 있으므로 영점 하나하나를 모르고도 합을 알게 됩니다.

## 증명

:::idea
그린 핵의 작용소의 고유공간은 모두 $Je_n$ 하나로 생성되고 핵공간은 $0$이므로 스펙트럼 정리에서 완비성이 나온다. (3)은 $x^{\nu+1/2}$과 그것을 핵으로 한 번 적분한 함수에 파스발 항등식을 쓴다.
:::

:::hint
$f(x) = x^{\nu+1/2}$의 계수는 $\int_0^1 x^{\nu+1}\operatorname{J}_\nu(j_nx)\,dx$로 구해진다.
:::

:::hint
$f$가 연속함수 $h$의 적분핵에 의한 상이면 계수에 $j_n^{-2}$이 더 붙는다. 이 인수가 급수를 고르게 수렴시킨다.
:::

:::proof
$T = \mathsf{Op}_{\mathsf{k}_\nu}$라 하자. 그린 핵의 (3)에 의해 $T$는 콤팩트 자기수반이고 $\operatorname{Ker} T = \{0\}$이며, 고윳값은 서로 다른 수 $j_n^{-2}$들이고 그 고유공간은 $Je_n$의 상수배 전체이다. 베셀 함수의 직교성의 (4)에 의해 $\lVert Je_n \rVert = 1$이므로 $\{Je_n\}$은 이 고유공간의 정규직교 기저이다.

**1의 증명.** [[spectral-theorem-for-compact-self-adjoint-operators|콤팩트 자기수반작용소의 스펙트럼 정리]]의 (6)의 (i)에 의해 $\{Je_n : n \in \mathbb{N}\}$은 $\mathbf{L}^2([0, 1], \mathbb{R})$의 정규직교 기저이다. $n$을 $Je_n$으로 보내는 함수는 전단사이므로 그 (6)의 (iv)에 의해 $Jf = \sum_{n=1}^{\infty} c_n(f)\,Je_n$이고, $J$는 내적을 보존하므로 첫째 주장이 나온다. 둘째 주장은 정규직교 기저의 (1)의 (e)이다. 계수가 모두 $0$이면 $Jf = 0$이고, $J$는 단사이므로(연속함수의 공간의 완비화의 (1)) $f = 0$이다.

**2의 증명.** $f(x) = \sqrt{x}\,g(x)$로 두자. $x > 0$에서 $c_n(f)\,e_n(x) = \sqrt{x}\,a_n\operatorname{J}_\nu(j_nx)$이다. 실제로
$$
\begin{aligned}
c_n(f) &= \frac{\sqrt{2}}{|\operatorname{J}_{\nu+1}(j_n)|} \\
&\quad \cdot \int_0^1 x\,g(x)\operatorname{J}_\nu(j_nx)\,dx
\end{aligned}
$$
이므로 여기에 $\frac{\sqrt{2}}{|\operatorname{J}_{\nu+1}(j_n)|}$를 곱하면 $a_n$이다. 따라서 (2)의 피적분함수는 $(0, 1]$에서 (1)의 것과 같다. 닫힌구간 위의 적분과 이상적분은 [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (ii)에 의해 같다.

**4의 앞부분.** $f$가 $h$의 적분핵에 의한 상이면 [[integral-operator-with-continuous-kernel|연속인 핵이 주는 적분 작용소]]의 (1)의 (ii)에 의해 $Jf = TJh$이므로
$$
\begin{aligned}
c_n(f) &= \langle TJh, Je_n \rangle \\
&= \langle Jh, TJe_n \rangle = j_n^{-2}c_n(h)
\end{aligned}
$$
이다. (1)에 의해 $Jh = \sum_{n=1}^{\infty} c_n(h)\,Je_n$이고 $\sum_{n=1}^{\infty} c_n(h)^2 < \infty$이다. 적분 작용소의 (7)의 (iii)을 $E = \{e_n : n \in \mathbb{N}\}$과 $\xi = Jh$에 쓰면, $c_n(h)j_n^{-2}e_n$의 순서 없는 합이 고른 노름에서 $f$이고, 모든 $x$에서 유한 합 $\sum_{n=1}^{N} |c_n(h)j_n^{-2}e_n(x)|$는 $N$에 무관한 수 이하이다. 첫째에서 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (1)의 (iv)에 의해 고른 수렴이, 둘째에서 절대수렴이 나온다.

**3의 증명.** $f_0(x) = x^{\nu+1/2}$으로 두자. [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)을 $a = j_n$, $r = 1$로 쓰면
$$
\begin{aligned}
c_n(f_0) &= \frac{\sqrt{2}}{|\operatorname{J}_{\nu+1}(j_n)|} \\
&\quad \cdot \int_0^1 x^{\nu+1}\operatorname{J}_\nu(j_nx)\,dx \\
&= \frac{\sqrt{2}}{j_n}\cdot\frac{\operatorname{J}_{\nu+1}(j_n)}{|\operatorname{J}_{\nu+1}(j_n)|}
\end{aligned}
$$
이다. 따라서 $c_n(f_0)^2 = \frac{2}{j_n^2}$이고
$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{2}{j_n^2} &= \int_0^1 x^{2\nu+1}\,dx \\
&= \frac{1}{2(\nu + 1)}
\end{aligned}
$$
이다. 이것이 첫째 등식이다.
$$
f_1(x) = \frac{x^{\nu+1/2} - x^{\nu+5/2}}{4(\nu + 1)}
$$
로 두자. $r = \nu + \frac{5}{2}$이면 $\nu^2 - \frac{1}{4} - r(r - 1) = -4(\nu + 1)$이므로 $f_1$은 $h = f_0$일 때 그린 핵의 (2)의 (가)를 만족하고, (나)도 만족한다. 따라서 $f_1(x) = \int_0^1 \mathsf{k}_\nu(x, t)\,f_0(t)\,dt$이고, 방금 보인 것에 의해 $c_n(f_1) = j_n^{-2}c_n(f_0)$이다. 정규직교 기저의 (2)에 의해
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \frac{2}{j_n^4} = \int_0^1 f_0f_1 \\
&= \frac{1}{4(\nu + 1)}\Bigl(\frac{1}{2\nu + 2} - \frac{1}{2\nu + 4}\Bigr) \\
&= \frac{1}{8(\nu + 1)^2(\nu + 2)}
\end{aligned}
$$
이고
$$
\begin{aligned}
&\sum_{n=1}^{\infty} \frac{2}{j_n^6} = \int_0^1 f_1^2 \\
&= \frac{1}{16(\nu + 1)^2}\Bigl(\frac{1}{2\nu + 2} \\
&\qquad - \frac{2}{2\nu + 4} + \frac{1}{2\nu + 6}\Bigr) \\
&= \frac{1}{16(\nu + 1)^3(\nu + 2)(\nu + 3)}
\end{aligned}
$$
이다.

**4의 뒷부분.** $f_1$의 전개에서
$$
\begin{aligned}
&c_n(f_1)\,e_n(x) \\
&= \frac{\sqrt{2}}{j_n^3}\cdot\frac{\operatorname{J}_{\nu+1}(j_n)}{|\operatorname{J}_{\nu+1}(j_n)|} \\
&\qquad \cdot \frac{\sqrt{2x}\operatorname{J}_\nu(j_nx)}{|\operatorname{J}_{\nu+1}(j_n)|} \\
&= \frac{2\sqrt{x}\operatorname{J}_\nu(j_nx)}{j_n^3\operatorname{J}_{\nu+1}(j_n)}
\end{aligned}
$$
이다. $0 < x \le 1$에서 이 급수의 합이 $f_1(x)$이므로 양변에 $\frac{4(\nu + 1)}{\sqrt{x}}$을 곱하면 된다.
:::

## 예시와 반례

:::example[제타 값]
$\nu = \frac{1}{2}$이면 $j_n = n\pi$입니다. (3)의 세 등식은
$$
\begin{aligned}
\sum_{n=1}^{\infty} \frac{1}{n^2} &= \frac{\pi^2}{6}, \\
\sum_{n=1}^{\infty} \frac{1}{n^4} &= \frac{\pi^4}{90}, \\
\sum_{n=1}^{\infty} \frac{1}{n^6} &= \frac{\pi^6}{945}
\end{aligned}
$$
이 됩니다.
:::

:::example[합으로 $j_{0,1}$ 어림하기]
$\nu = 0$이면 세 합은 $\frac{1}{4}$, $\frac{1}{32}$, $\frac{1}{192}$입니다. $j_{0,1}^{-6}$은 셋째 합보다 작으므로 $j_{0,1} > 192^{1/6} > 2.40$입니다. 또 모든 $n$에서 $j_{0,n}^{-6} \le j_{0,1}^{-2}\,j_{0,n}^{-4}$이므로 $\frac{1}{192} \le \frac{1}{32}j_{0,1}^{-2}$, 곧 $j_{0,1}^2 \le 6$이고 $j_{0,1} < 2.45$입니다. 급수를 하나도 더하지 않고 첫 영점을 이만큼 가두었습니다.
:::

:::example[포물면의 전개]
(4)에서 $\nu = 0$이면 $0 < x \le 1$에서
$$
1 - x^2 = 8\sum_{n=1}^{\infty} \frac{\operatorname{J}_0(j_{0,n}x)}{j_{0,n}^3\operatorname{J}_1(j_{0,n})}
$$
입니다. 처음 세 항의 계수는 $1.1080$, $-0.1398$, $0.0455$쯤이라 첫 항이 거의 전부입니다.
:::

:::counterexample[제곱평균으로 수렴해도 끝점의 값은 다를 수 있다]
$\nu = 0$이고 $g = 1$이면 $\int_0^1 x\operatorname{J}_0(j_nx)\,dx = \frac{\operatorname{J}_1(j_n)}{j_n}$이므로 $a_n = \frac{2}{j_n\operatorname{J}_1(j_n)}$입니다. (2)의 적분은 $0$으로 수렴합니다. 그런데 $x = 1$에서는 모든 항이 $\operatorname{J}_0(j_n) = 0$이므로 합이 $0$이고 $g(1) = 1$과 다릅니다. (4)의 고른 수렴에는 $f$가 연속함수의 적분핵에 의한 상이라는 가정이 쓰입니다.
:::

## 확인 질문

:::check[하나를 빼면]
$\{Je_n : n \ge 2\}$도 $\mathbf{L}^2([0, 1], \mathbb{R})$의 정규직교 기저입니까?

**답.** 아닙니다. 정규직교 집합이지만 $Je_1$이 이 집합과 직교하고 $0$이 아닙니다. (1)의 마지막 문장도 깨집니다. $f = e_1$은 $n \ge 2$인 모든 계수가 $0$이지만 영함수가 아닙니다.
:::

:::check[$\sum_n j_{1,n}^{-2}$과 $\sum_n j_{0,n}^{-2}$]
두 합을 구하고, 어느 쪽이 큰지를 영점의 엇갈림과 견주어 설명하십시오.

**답.** $\frac{1}{8}$과 $\frac{1}{4}$입니다. $j_{0,n} < j_{1,n}$이므로 항마다 $j_{1,n}^{-2} < j_{0,n}^{-2}$이고, 합도 차수가 $0$인 쪽이 큽니다.
:::
