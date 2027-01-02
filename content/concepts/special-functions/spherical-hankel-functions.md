---
title: 구면 한켈 함수
title_en: Spherical Hankel Functions
aliases: [구면 한켈 함수의 크기, 구면 노이만 함수, 구면 베셀 함수, spherical Hankel functions, spherical Bessel functions, spherical Neumann functions, modulus of spherical Hankel functions]
kind: definition
field: special-functions
msc: ["33C10", "35J05"]
level: grad
summary: 세 차원의 헬름홀츠 방정식을 반지름과 방향으로 나눌 때 나오는 방정식의 해 가운데 바깥으로 나가는 파동을 나타내는 것을 점화식으로 정한다. 유한한 합으로 된 식과 크기의 제곱의 식을 증명하고, 여기서 영점이 없다는 것과 크기와 로그도함수의 위아래 어림을 얻는다.
requires: [complex-number, complex-exponential-function, factorial-from-zero, derivative-of-complex-valued-function, plane-wave-expansion, bessel-recurrence-relations, wronskian]
proof: full
sources:
  - ref: graessle-sauter-dtn-sphere
    loc: "3.2절 정리 3.4 p.6; 4.2절 정리 4.1 pp.10–11, 보조정리 4.2 p.11, 식 (4.24)–(4.26) p.13"
    checked: original
    note: "출처는 모든 차원의 구면에서 디리클레 값을 법선도함수로 보내는 작용소의 계수의 실수부와 허수부를 어림한다. 방정식을 −Δu + s²u = 0 으로 쓰므로 s = −ik 로 옮겨 읽는다. 세 차원(출처의 ν 가 1/2)에서 s 가 순허수일 때의 정리 4.1 (iii), (iv) 가 이 항목의 (5)의 부등식이다. 출처도 로그도함수의 실수부와 허수부를 절댓값의 제곱과 론스키안으로 적고((4.25), (4.26)), 절댓값의 제곱의 크기는 적분 공식에서 나오는 보조정리 4.2 로 누른다. 그 식 (4.15)의 왼쪽 부등식은 x 와 절댓값의 제곱을 곱한 것이 단조감소라는 말이어서, 반정수 차수에서 (4)의 (i)의 단조감소와 같다. 이 항목은 적분 공식 대신 (3)의 유한합을 쓴다. 정리 3.4 의 (iii), (iv)는 작용소 전체의 실수부와 허수부의 부호를 적은 것이다."
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[33.1] The spherical Bessel functions 절, 식 (33.5)–(33.8) pp.169–170"
    checked: original
    note: "구면 한켈 함수를 n + ij 로 두므로 이 항목의 𝗁ₙ 은 출처의 것에 −i 를 곱한 것이다. 차수 0 의 식, 멀리에서의 모습과 원점 가까이에서의 첫 항을 증명 없이 적는다. 멀리에서의 모습은 (1)의 (iv)와 맞고, 원점 가까이에서의 첫 항의 계수 (2n − 1)!! 과 1/(2n + 1)!! 은 (4)의 (ii), (iii)에 나타나는 수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$x$는 양수, $n$은 $0$ 이상인 정수이다. [[complex-number|복소수]] $i$와 [[complex-exponential-function|복소수에서의 exp]], $0$부터의 [[factorial-from-zero|계승]]을 쓰고, 실수에서 복소수로 가는 함수의 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 실수 $b_n(x) = \sqrt{\frac{\pi}{2x}}\,\operatorname{J}_{n+1/2}(x)$는 [[plane-wave-expansion|평면파의 르장드르 전개]]의 것이다. $n \ge 1$이면 $(2n - 1)!! = 1 \cdot 3 \cdots (2n - 1)$로 쓰고 $(-1)!! = 1$로 둔다.

**구면 한켈 함수.** 함수 $\mathsf{h}_n : (0, \infty) \to \mathbb{C}$를
$$
\begin{aligned}
\mathsf{h}_0(x) &= -\frac{i\exp(ix)}{x}, \\
\mathsf{h}_{n+1}(x) &= \frac{n}{x}\,\mathsf{h}_n(x) - \mathsf{h}_n'(x)
\end{aligned}
$$
로 정하고 차수가 $n$인 (제1종) **구면 한켈 함수**(spherical Hankel function of the first kind)라 한다. $\mathsf{y}_n = \operatorname{Im}\mathsf{h}_n$을 **구면 노이만 함수**(spherical Neumann function)라 한다. $b_n$은 흔히 구면 베셀 함수라 부르는 것이다. 처음 둘은
$$
\begin{aligned}
\mathsf{h}_0(x) &= \frac{\sin x - i\cos x}{x}, \\
\mathsf{h}_1(x) &= -\frac{(x + i)\exp(ix)}{x^2}
\end{aligned}
$$
이다.

다음이 성립한다.

1. (**식과 방정식**)
   - (i)
     $$
     \begin{aligned}
     &\mathsf{h}_n(x) = (-i)^{n+1}\,\frac{\exp(ix)}{x} \\
     &\quad \cdot \sum_{j=0}^{n}\frac{(n + j)!}{j!\,(n - j)!}\Bigl(\frac{i}{2x}\Bigr)^j
     \end{aligned}
     $$
     이다.
   - (ii) $\mathsf{h}_n$은 방정식
     $$
     \begin{aligned}
     &y'' + \frac{2}{x}\,y' \\
     &\quad + \Bigl(1 - \frac{n(n + 1)}{x^2}\Bigr)y = 0
     \end{aligned}
     $$
     의 해이고 $\operatorname{Re}\mathsf{h}_n = b_n$이다.
   - (iii) $n \ge 1$이면
     $$
     \begin{aligned}
     \mathsf{h}_{n-1} &= \frac{n + 1}{x}\,\mathsf{h}_n + \mathsf{h}_n', \\
     \frac{2n + 1}{x}\,\mathsf{h}_n &= \mathsf{h}_{n-1} + \mathsf{h}_{n+1}
     \end{aligned}
     $$
     이다.
   - (iv) $x \to \infty$일 때
     $$
     \begin{aligned}
     &x\exp(-ix)\,\mathsf{h}_n(x) \\
     &\quad \to (-i)^{n+1}, \\
     &x\exp(-ix)\,\mathsf{h}_n'(x) \\
     &\quad \to i\,(-i)^{n+1}
     \end{aligned}
     $$
     이다.
2. (**론스키안**) 모든 $x > 0$에서
   $$
   b_n(x)\mathsf{y}_n'(x) - b_n'(x)\mathsf{y}_n(x) = \frac{1}{x^2}
   $$
   이다. 따라서 $\mathsf{h}_n$은 영점이 없고, (1)의 (ii)의 방정식의 복소수값 해는 모두 복소수 $\alpha$, $\beta$에 의해 $\alpha\mathsf{h}_n + \beta\overline{\mathsf{h}_n}$ 꼴로 꼭 한 가지로 쓰인다.
3. (**크기의 제곱**) $c_0 = 1$이고 $0 \le j < n$일 때
   $$
   \begin{aligned}
   &c_{j+1} \\
   &\ = \tfrac{(2j + 1)(n - j)(n + j + 1)}{2(j + 1)}\,c_j
   \end{aligned}
   $$
   로 두면 $c_0, \dots, c_n$은 양수이고 $c_n = \bigl((2n - 1)!!\bigr)^2$이며, 모든 $x > 0$에서
   $$
   x^2|\mathsf{h}_n(x)|^2 = \sum_{j=0}^{n}\frac{c_j}{x^{2j}}
   $$
   이다.
4. (**크기의 어림**)
   - (i) $x|\mathsf{h}_n(x)|$는 $x$에 대하여 단조감소이고 $1$ 이상이다. 따라서 $0 < a \le r$이면
     $$
     \Bigl|\frac{\mathsf{h}_n(r)}{\mathsf{h}_n(a)}\Bigr| \le \frac{a}{r}
     $$
     이다.
   - (ii) $(2n - 1)!!\,x^{-n-1} \le |\mathsf{h}_n(x)|$이고, $2x^2 < n + 1$이면
     $$
     \begin{aligned}
     &x^2|\mathsf{h}_n(x)|^2 \\
     &\ \le \frac{\bigl((2n - 1)!!\bigr)^2x^{-2n}}{1 - \frac{2x^2}{n + 1}}
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\Bigl|\frac{b_n(x)}{\mathsf{h}_n(x)}\Bigr| \\
     &\ \le \frac{x^{2n+1}}{(2n + 1)!!\,(2n - 1)!!}
     \end{aligned}
     $$
     이고 왼쪽은 $1$ 이하이다.
5. (**로그도함수**) $\mathfrak{z}_n(x) = \dfrac{x\,\mathsf{h}_n'(x)}{\mathsf{h}_n(x)}$로 쓰면
   $$
   \begin{aligned}
   &-(n + 1) \le \operatorname{Re}\mathfrak{z}_n(x) \le -1, \\
   &\operatorname{Im}\mathfrak{z}_n(x) = \frac{1}{x|\mathsf{h}_n(x)|^2}, \\
   &0 < \operatorname{Im}\mathfrak{z}_n(x) \le x
   \end{aligned}
   $$
   이다. 따라서 $\mathsf{h}_n'$도 영점이 없다. $n = 0$이면 $\mathfrak{z}_0(x) = -1 + ix$이다.
:::

:::english
Let $x > 0$ and let $n$ be a nonnegative integer. The real number $b_n(x) = \sqrt{\frac{\pi}{2x}}\,\operatorname{J}_{n+1/2}(x)$ is that of the Legendre expansion of a plane wave. Write $(2n - 1)!! = 1 \cdot 3 \cdots (2n - 1)$ for $n \ge 1$ and $(-1)!! = 1$.

**Spherical Hankel functions.** Define $\mathsf{h}_n : (0, \infty) \to \mathbb{C}$ by
$$
\begin{aligned}
\mathsf{h}_0(x) &= -\frac{i\exp(ix)}{x}, \\
\mathsf{h}_{n+1}(x) &= \frac{n}{x}\,\mathsf{h}_n(x) - \mathsf{h}_n'(x).
\end{aligned}
$$
This is the **spherical Hankel function of the first kind** of order $n$, and $\mathsf{y}_n = \operatorname{Im}\mathsf{h}_n$ is the **spherical Neumann function**. The $b_n$ are usually called spherical Bessel functions. The first two are
$$
\begin{aligned}
\mathsf{h}_0(x) &= \frac{\sin x - i\cos x}{x}, \\
\mathsf{h}_1(x) &= -\frac{(x + i)\exp(ix)}{x^2}.
\end{aligned}
$$

The following hold.

1. (**Formula and equation**)
   - (i)
     $$
     \begin{aligned}
     &\mathsf{h}_n(x) = (-i)^{n+1}\,\frac{\exp(ix)}{x} \\
     &\quad \cdot \sum_{j=0}^{n}\frac{(n + j)!}{j!\,(n - j)!}\Bigl(\frac{i}{2x}\Bigr)^j .
     \end{aligned}
     $$
   - (ii) $\mathsf{h}_n$ solves
     $$
     \begin{aligned}
     &y'' + \frac{2}{x}\,y' \\
     &\quad + \Bigl(1 - \frac{n(n + 1)}{x^2}\Bigr)y = 0,
     \end{aligned}
     $$
     and $\operatorname{Re}\mathsf{h}_n = b_n$.
   - (iii) For $n \ge 1$
     $$
     \begin{aligned}
     \mathsf{h}_{n-1} &= \frac{n + 1}{x}\,\mathsf{h}_n + \mathsf{h}_n', \\
     \frac{2n + 1}{x}\,\mathsf{h}_n &= \mathsf{h}_{n-1} + \mathsf{h}_{n+1}.
     \end{aligned}
     $$
   - (iv) As $x \to \infty$,
     $$
     \begin{aligned}
     &x\exp(-ix)\,\mathsf{h}_n(x) \\
     &\quad \to (-i)^{n+1}, \\
     &x\exp(-ix)\,\mathsf{h}_n'(x) \\
     &\quad \to i\,(-i)^{n+1}.
     \end{aligned}
     $$
2. (**Wronskian**) For all $x > 0$
   $$
   b_n(x)\mathsf{y}_n'(x) - b_n'(x)\mathsf{y}_n(x) = \frac{1}{x^2}.
   $$
   Hence $\mathsf{h}_n$ has no zero, and every complex-valued solution of the equation in (1)(ii) is $\alpha\mathsf{h}_n + \beta\overline{\mathsf{h}_n}$ for exactly one pair of complex numbers $\alpha$, $\beta$.
3. (**Square of the modulus**) Put $c_0 = 1$ and, for $0 \le j < n$,
   $$
   \begin{aligned}
   &c_{j+1} \\
   &\ = \tfrac{(2j + 1)(n - j)(n + j + 1)}{2(j + 1)}\,c_j .
   \end{aligned}
   $$
   Then $c_0, \dots, c_n$ are positive, $c_n = \bigl((2n - 1)!!\bigr)^2$, and for all $x > 0$
   $$
   x^2|\mathsf{h}_n(x)|^2 = \sum_{j=0}^{n}\frac{c_j}{x^{2j}}.
   $$
4. (**Bounds for the modulus**)
   - (i) $x|\mathsf{h}_n(x)|$ is decreasing in $x$ and at least $1$. Hence for $0 < a \le r$
     $$
     \Bigl|\frac{\mathsf{h}_n(r)}{\mathsf{h}_n(a)}\Bigr| \le \frac{a}{r}.
     $$
   - (ii) $(2n - 1)!!\,x^{-n-1} \le |\mathsf{h}_n(x)|$, and if $2x^2 < n + 1$ then
     $$
     \begin{aligned}
     &x^2|\mathsf{h}_n(x)|^2 \\
     &\ \le \frac{\bigl((2n - 1)!!\bigr)^2x^{-2n}}{1 - \frac{2x^2}{n + 1}}.
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &\Bigl|\frac{b_n(x)}{\mathsf{h}_n(x)}\Bigr| \\
     &\ \le \frac{x^{2n+1}}{(2n + 1)!!\,(2n - 1)!!},
     \end{aligned}
     $$
     and the left side is at most $1$.
5. (**Logarithmic derivative**) With $\mathfrak{z}_n(x) = \dfrac{x\,\mathsf{h}_n'(x)}{\mathsf{h}_n(x)}$,
   $$
   \begin{aligned}
   &-(n + 1) \le \operatorname{Re}\mathfrak{z}_n(x) \le -1, \\
   &\operatorname{Im}\mathfrak{z}_n(x) = \frac{1}{x|\mathsf{h}_n(x)|^2}, \\
   &0 < \operatorname{Im}\mathfrak{z}_n(x) \le x .
   \end{aligned}
   $$
   Hence $\mathsf{h}_n'$ has no zero either. For $n = 0$, $\mathfrak{z}_0(x) = -1 + ix$.
:::

## 직관

세 차원에서 한 점을 중심으로 진동하는 파동을 반지름과 방향으로 나누면, 반지름의 함수는 (1)의 (ii)의 방정식을 만족합니다. $b_n$은 중심에서도 유계인 해이므로 안쪽 문제에 맞습니다. 바깥 문제에는 중심이 들어 있지 않으니 중심에서 유계일 필요가 없고, 대신 멀리서 어느 쪽으로 가는 파동인지가 중요합니다. 시간 인수를 $\exp(-i\sigma t)$로 잡으면 $\exp(ix)$가 곱해진 쪽이 나가는 파동이고, 그것이 $\mathsf{h}_n$입니다. 켤레 $\overline{\mathsf{h}_n}$은 들어오는 파동입니다.

가장 간단한 $\mathsf{h}_0$은 $\exp(ix)$를 거리로 나눈 구면파입니다. 차수가 올라가도 멀리서의 모습은 상수배만 다릅니다. 달라지는 것은 가까이에서의 크기입니다. (3)을 보면 $x^2|\mathsf{h}_n|^2$은 멀리서 $1$이고 가까이에서는 $x^{-2n}$의 크기로 커집니다. 그 경계는 대략 $x$가 $n$만 한 곳입니다. 그래서 방향에 따라 빠르게 떨리는 성분($n$이 큰 성분)은 물체 둘레에는 크게 있어도 멀리까지 거의 나가지 못합니다.

$|\mathsf{h}_n|^2 = b_n^2 + \mathsf{y}_n^2$에서 $b_n$과 $\mathsf{y}_n$은 저마다 떨면서 $0$을 지나지만 제곱의 합은 떨지 않습니다. $\cos^2 + \sin^2$이 떨지 않는 것과 같습니다. 이 사실 덕분에 바깥 문제에서는 나누는 수 $\mathsf{h}_n(ka)$가 $0$이 되는 일이 없습니다. 안쪽 문제에서 $b_n(ka) = 0$인 공명이 생기는 것과 다른 점입니다.

(5)의 $\mathfrak{z}_n$은 값에서 법선도함수를 읽는 비입니다. 실수부가 음수인 것은 멀어질수록 작아진다는 뜻이고, 허수부가 양수인 것은 에너지가 바깥으로 나간다는 뜻입니다.

:::figure{name="spherical-hankel-functions" alt="위 그림에서 차수 4의 구면 베셀 함수와 구면 노이만 함수에 x를 곱한 두 곡선이 물결치고, 위아래의 둘레 곡선은 물결치지 않고 멀리에서 1과 −1에 다가간다. 아래 그림은 차수 0부터 8까지 x와 구면 한켈 함수의 크기를 곱한 값의 로그 눈금 곡선으로, x가 작을 때 차수가 클수록 높고 멀리에서는 모두 1에 모인다."}
$\mathsf{h}_n = b_n + i\mathsf{y}_n$에 $x$를 곱한 것입니다. $b_n$과 $\mathsf{y}_n$은 저마다 떨지만 둘레 $\pm x|\mathsf{h}_n(x)|$는 떨지 않고 줄어들어 $\pm 1$로 갑니다. 아래는 (3)의 식을 로그 눈금으로 그린 것입니다. 차수 $n$을 키우면 $x$가 $n$보다 작은 가까운 쪽에서 크기가 급히 커지고, 먼 쪽에서는 차수에 거의 상관이 없습니다.
:::

## 증명

:::idea
(1)은 점화식으로 하는 귀납법이다. (3)은 $w = x\mathsf{h}_n$이 만족하는 방정식에서 $p = |w|^2$의 3계 방정식을 얻고, $p$가 $\frac{1}{x}$의 다항식이라는 것을 이용해 계수를 차례로 정한다. (4)와 (5)는 계수가 모두 양수라는 데서 나온다.
:::

:::hint
$y$가 차수 $n$의 방정식의 해이고 $z = \frac{n}{x}y - y'$이면 $y = \frac{n+2}{x}z + z'$이다. 이 식을 미분하면 $z$의 방정식이 나온다.
:::

:::hint
$w'' = -Qw$이고 $Q$가 실수값이면 $(|w'|^2)' = -Q(|w|^2)'$이다.
:::

:::proof
**(1)의 (i).** $0 \le j \le n$에서 $A_{n,j} = \frac{(n+j)!}{j!\,(n-j)!}$로 두고, 그 밖의 정수 $j$에서는 $A_{n,j} = 0$으로 둔다. $n = 0$이면 (i)은 정의이다. $n$에서 (i)이 성립한다고 하자. 미분하면
$$
\begin{aligned}
&\mathsf{h}_n'(x) = (-i)^{n+1}\exp(ix) \\
&\quad \cdot \sum_{j=0}^{n}A_{n,j}\Bigl(\frac{i}{2}\Bigr)^j \\
&\qquad \cdot \bigl(ix^{-j-1} - (j + 1)x^{-j-2}\bigr)
\end{aligned}
$$
이므로 $\frac{n}{x}\mathsf{h}_n - \mathsf{h}_n'$은 $(-i)^{n+1}\exp(ix)$에
$$
\begin{aligned}
&\sum_{j=0}^{n}A_{n,j}\Bigl(\frac{i}{2}\Bigr)^j \\
&\quad \cdot \bigl(-ix^{-j-1} + (n + j + 1)x^{-j-2}\bigr)
\end{aligned}
$$
를 곱한 것이다. $\bigl(\frac{i}{2}\bigr)^{j-1} = -2i\bigl(\frac{i}{2}\bigr)^j$이므로 이 합에서 $x^{-j-1}$의 계수는
$$
-i\Bigl(\frac{i}{2}\Bigr)^j\bigl(A_{n,j} + 2(n + j)A_{n,j-1}\bigr)
$$
이다. 괄호 안이 $A_{n+1,j}$임을 보이면 된다. $j = 0$이면 둘 다 $1$이다. $1 \le j \le n$이면
$$
\begin{aligned}
&A_{n,j} + 2(n + j)A_{n,j-1} \\
&\ = \frac{(n + j)!}{j!\,(n + 1 - j)!} \\
&\qquad \cdot \bigl((n + 1 - j) + 2j\bigr) \\
&\ = \frac{(n + 1 + j)!}{j!\,(n + 1 - j)!} = A_{n+1,j}
\end{aligned}
$$
이다. $j = n + 1$이면
$$
\begin{aligned}
&2(2n + 1)A_{n,n} = \frac{2(2n + 1)!}{n!} \\
&\quad = \frac{(2n + 2)!}{(n + 1)!} = A_{n+1,n+1}
\end{aligned}
$$
이다. 따라서 (i)은 $n + 1$에서도 성립한다. $n = 1$을 넣으면 위에 적은 $\mathsf{h}_1$의 식이다.

**(1)의 (ii)와 (iii).** $x\mathsf{h}_0 = -i\exp(ix)$의 이계도함수는 $-x\mathsf{h}_0$이고 $(xy)'' = x\bigl(y'' + \frac{2}{x}y'\bigr)$이므로 $n = 0$에서 (ii)의 방정식이 성립한다. $y$가 차수 $n$의 방정식의 두 번 미분가능한 복소수값 해이고 도함수가 몇 번이든 있다고 하고 $z = \frac{n}{x}y - y'$으로 두자. 방정식에서 $y''$을 없애면
$$
\begin{aligned}
z' &= -\frac{n}{x^2}y + \frac{n}{x}y' - y'' \\
&= \frac{n + 2}{x}y' \\
&\quad + \Bigl(1 - \frac{n(n + 2)}{x^2}\Bigr)y
\end{aligned}
$$
이고 $\frac{n+2}{x}z = \frac{n(n+2)}{x^2}y - \frac{n+2}{x}y'$이므로
$$
y = \frac{n + 2}{x}z + z'
$$
이다. 이 식을 $y' = \frac{n}{x}y - z$의 양쪽에 넣으면
$$
\begin{aligned}
&-\frac{n + 2}{x^2}z + \frac{n + 2}{x}z' + z'' \\
&\ = \frac{n(n + 2)}{x^2}z + \frac{n}{x}z' - z
\end{aligned}
$$
이고, 정리하면 $z$는 차수 $n + 1$의 방정식을 만족한다. 그러므로 귀납법에 의해 $\mathsf{h}_n$은 차수 $n$의 방정식의 해이고 $\mathsf{h}_n = \frac{n+2}{x}\mathsf{h}_{n+1} + \mathsf{h}_{n+1}'$이다. 이것이 (iii)의 첫째 식이고, 정의의 식 $\mathsf{h}_{n+1} = \frac{n}{x}\mathsf{h}_n - \mathsf{h}_n'$과 더하면 둘째 식이다.

[[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 의해 $b_0(x) = \frac{\sin x}{x} = \operatorname{Re}\mathsf{h}_0(x)$이다. 같은 항목의 (2)의 둘째 식을 $\nu = n + \frac{1}{2}$에서 쓰면
$$
\begin{aligned}
b_n' &= -\frac{1}{2x}b_n + \frac{n + \frac12}{x}b_n - b_{n+1} \\
&= \frac{n}{x}b_n - b_{n+1}
\end{aligned}
$$
이므로 $b_n$은 $\operatorname{Re}\mathsf{h}_n$과 같은 점화식을 만족한다. 따라서 $\operatorname{Re}\mathsf{h}_n = b_n$이다.

**(1)의 (iv).** (i)에서 $j = 0$인 항의 계수는 $1$이고 $j \ge 1$인 항은 $x \to \infty$일 때 $0$으로 가므로 첫째 극한이 나온다. 둘째 극한은 위의 $\mathsf{h}_n'$의 식에서 같은 방법으로 나온다.

**(2).** $W = b_n\mathsf{y}_n' - b_n'\mathsf{y}_n$으로 두면 방정식에 의해 $W' = -\frac{2}{x}W$이고 $(x^2W)' = 0$이므로 $x^2W$는 상수이다. 한편 $W = \operatorname{Im}(\overline{\mathsf{h}_n}\,\mathsf{h}_n')$이고 (1)의 (iv)에 의해 $x^2\,\overline{\mathsf{h}_n}\,\mathsf{h}_n' \to i$이므로 그 상수는 $1$이다. $\mathsf{h}_n(x) = 0$이면 $b_n(x) = \mathsf{y}_n(x) = 0$이어서 $W(x) = 0$이 되므로 그런 $x$는 없다. [[wronskian|론스키안]]의 (4)에 의해 $b_n$, $\mathsf{y}_n$은 실수값 해 공간의 기저이다. 복소수값 해의 실수부와 허수부는 실수값 해이므로 복소수값 해는 $b_n$과 $\mathsf{y}_n$의 복소수 계수 일차결합으로 꼭 한 가지로 쓰이고, $b_n = \frac{1}{2}(\mathsf{h}_n + \overline{\mathsf{h}_n})$, $\mathsf{y}_n = \frac{1}{2i}(\mathsf{h}_n - \overline{\mathsf{h}_n})$이므로 (2)가 나온다.

**(3).** $N = n(n + 1)$, $Q = 1 - \frac{N}{x^2}$, $w = x\mathsf{h}_n$, $p = |w|^2 = w\overline{w}$로 두자. (1)의 (ii)에 의해 $w'' = -Qw$이다. $Q$는 실수값이므로
$$
\begin{aligned}
p' &= w'\overline{w} + w\overline{w'}, \\
p'' &= 2|w'|^2 - 2Qp, \\
(|w'|^2)' &= w''\overline{w'} + w'\overline{w''} = -Qp'
\end{aligned}
$$
이고, $Q' = \frac{2N}{x^3}$이므로
$$
\begin{aligned}
&p''' + 4\Bigl(1 - \frac{N}{x^2}\Bigr)p' \\
&\quad + \frac{4N}{x^3}\,p = 0
\end{aligned}
$$
이다. (1)의 (i)에 의해 $p$는 $x^{-1}$의 다항식이고 상수항은 $1$이다. $p = \sum_{m=0}^{2n}d_mx^{-m}$으로 쓰고 $m > 2n$이면 $d_m = 0$으로 두자. $x^{-m}$을 위의 식의 왼쪽에 넣으면
$$
\begin{aligned}
&-4m\,x^{-m-1} \\
&\ + (m + 1)\bigl(4N - m(m + 2)\bigr)x^{-m-3}
\end{aligned}
$$
이다. 모든 $x > 0$에서 $0$인 $x^{-1}$의 다항식은 계수가 모두 $0$이므로, $x^{-2}$의 계수에서 $d_1 = 0$이고 $x^{-m-3}$의 계수에서 $0$ 이상인 모든 정수 $m$에 대하여
$$
\begin{aligned}
&4(m + 2)\,d_{m+2} \\
&\ = (m + 1)\bigl(4N - m(m + 2)\bigr)d_m
\end{aligned}
$$
이다. 따라서 $m$이 홀수이면 $d_m = 0$이다. $m = 2j$로 두고 $N - j(j + 1) = (n - j)(n + j + 1)$을 쓰면 $d_{2j}$는 $c_j$의 점화식을 만족하고 $d_0 = c_0$이므로 $0 \le j \le n$에서 $d_{2j} = c_j$이다. $j < n$이면 점화식의 인수는 모두 양수이므로 $c_j > 0$이다. 끝으로
$$
\begin{aligned}
c_n &= \prod_{j=0}^{n-1}\frac{(2j + 1)(n - j)(n + j + 1)}{2(j + 1)} \\
&= (2n - 1)!! \cdot \frac{(2n)!}{2^n\,n!}
\end{aligned}
$$
이고 $(2n)! = 2^n\,n!\,(2n - 1)!!$이므로 $c_n = ((2n - 1)!!)^2$이다.

**(4).** (3)의 오른쪽은 계수가 $0$ 이상이므로 $x$에 대하여 단조감소이고 $c_0 = 1$ 이상이다. 이것이 (i)의 앞부분이고, $r|\mathsf{h}_n(r)| \le a|\mathsf{h}_n(a)|$에서 뒷부분이 나온다. (3)의 오른쪽에서 $j = n$인 항만 남기면 (ii)의 첫 부등식이다. $n \ge 1$이고 $0 \le j < n$이면 $\frac{2j+1}{j+1} \ge 1$, $n - j \ge 1$, $n + j + 1 \ge n + 1$이므로 $c_j \le \frac{2}{n+1}c_{j+1}$이고, 되풀이하면 $c_{n-l} \le \bigl(\frac{2}{n+1}\bigr)^lc_n$이다. 따라서
$$
\begin{aligned}
&x^2|\mathsf{h}_n(x)|^2 \\
&\ \le c_nx^{-2n}\sum_{l=0}^{n}\Bigl(\frac{2x^2}{n + 1}\Bigr)^l
\end{aligned}
$$
이고, $2x^2 < n + 1$이면 등비급수의 합으로 누를 수 있다. $n = 0$이면 왼쪽이 $1$이므로 분명하다. (iii)은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 (2)와 $\frac{2^n\,n!}{(2n + 1)!} = \frac{1}{(2n + 1)!!}$, (ii)의 첫 부등식에서 나온다. $b_n = \operatorname{Re}\mathsf{h}_n$이므로 왼쪽은 $1$ 이하이다.

**(5).** $\mathfrak{z}_n = \dfrac{x\,\overline{\mathsf{h}_n}\,\mathsf{h}_n'}{|\mathsf{h}_n|^2}$이다. 허수부는 (2)의 계산에 의해 $\frac{xW}{|\mathsf{h}_n|^2} = \frac{1}{x|\mathsf{h}_n|^2}$이고, (4)의 (i)에서 $x^2|\mathsf{h}_n|^2 \ge 1$이므로 $x$ 이하이다. 실수부는 $\frac{x(|\mathsf{h}_n|^2)'}{2|\mathsf{h}_n|^2}$이고, (3)에 의해 $|\mathsf{h}_n|^2 = \sum_{j=0}^{n}c_jx^{-2j-2}$이므로
$$
\operatorname{Re}\mathfrak{z}_n(x) = -\frac{\sum_{j=0}^{n}(j + 1)c_jx^{-2j}}{\sum_{j=0}^{n}c_jx^{-2j}}
$$
이다. 이것은 $-1, \dots, -(n + 1)$의 무게를 준 평균이므로 $-(n + 1)$과 $-1$ 사이에 있다. $\mathsf{h}_0' = \bigl(i - \frac{1}{x}\bigr)\mathsf{h}_0$이므로 $\mathfrak{z}_0(x) = -1 + ix$이다.
:::

## 예시와 반례

:::example[처음 세 함수의 크기]
(3)의 점화식으로 계수를 셈하면 $n = 1$에서 $c_1 = 1$, $n = 2$에서 $c_1 = 3$, $c_2 = 9$입니다. 따라서
$$
\begin{aligned}
x^2|\mathsf{h}_0|^2 &= 1, \\
x^2|\mathsf{h}_1|^2 &= 1 + \frac{1}{x^2}, \\
x^2|\mathsf{h}_2|^2 &= 1 + \frac{3}{x^2} + \frac{9}{x^4}
\end{aligned}
$$
입니다. $x = 1$이면 차례로 $1$, $2$, $13$이고, $x = 10$이면 $1$, $1.01$, $1.0309$입니다. 파장의 $\frac{1}{2\pi}$배인 거리에서는 크게 다르던 세 파동이, 그 열 배의 거리에서는 거의 같은 크기가 됩니다.

$n = 1$, $x = 1$에서 $\mathfrak{z}_1(1)$의 실수부는 $-\frac{1 + 2}{1 + 1} = -\frac{3}{2}$이고 허수부는 $\frac{1}{2}$입니다. (5)의 범위인 $[-2, -1]$과 $(0, 1]$에 들어 있습니다.
:::

:::example[작은 공에서는 처음 몇 항이면 충분하다]
반지름이 $a$인 공에 부딪힌 파동을 차수별로 나누면 계수에 $\frac{b_n(ka)}{\mathsf{h}_n(ka)}$가 나옵니다. $ka = 1$일 때 (4)의 (iii)은
$$
\Bigl|\frac{b_5(1)}{\mathsf{h}_5(1)}\Bigr| \le \frac{1}{11!!\,9!!} = \frac{1}{10395 \cdot 945}
$$
이라고 말해 줍니다. 오른쪽은 약 $1.02 \times 10^{-7}$입니다. 공의 크기가 파장보다 작으면 차수가 낮은 몇 항만 더해도 됩니다.
:::

:::counterexample[실수부나 허수부만 보면 영점이 있다]
$\mathsf{y}_0(x) = -\frac{\cos x}{x}$는 $x = \frac{\pi}{2}$에서 $0$이고 $b_0(x) = \frac{\sin x}{x}$는 $x = \pi$에서 $0$입니다. $\mathsf{h}_0$에 영점이 없는 것은 둘이 함께 $0$이 되지 않기 때문입니다. 일반적으로 $0$이 아닌 실수값 해는 $\alpha\mathsf{h}_n + \overline{\alpha\mathsf{h}_n}$ 꼴이고, (1)의 (iv)에 의해 멀리서 부호가 한없이 바뀝니다.
:::

:::counterexample[가장 큰 항 하나로 위에서 누를 수는 없다]
$x$가 작으면 $x^2|\mathsf{h}_n|^2$은 $c_nx^{-2n}$과 가깝지만 그보다 작지는 않습니다. $n = 1$이면 $1 + \frac{1}{x^2} > \frac{1}{x^2}$입니다. (4)의 (ii)의 분모 $1 - \frac{2x^2}{n + 1}$은 나머지 항의 몫입니다. 또 $x$가 크면 이 분모의 조건이 깨지고, 그때는 (i)의 아래쪽 어림 $1$이 실제 크기에 가깝습니다.
:::

## 확인 질문

:::check[켤레 $\overline{\mathsf{h}_n}$의 로그도함수의 허수부는 부호가 어떻게 되나요?]
음수입니다. $\overline{\mathfrak{z}_n}$이 켤레의 로그도함수이므로 실수부는 같고 허수부는 부호만 바뀝니다. 에너지가 안으로 들어오는 파동이라는 뜻입니다.
:::

:::check[$n = 0$일 때 (4)의 (i)에서 등호가 성립하나요?]
성립합니다. $x|\mathsf{h}_0(x)| = 1$이므로 $\bigl|\frac{\mathsf{h}_0(r)}{\mathsf{h}_0(a)}\bigr| = \frac{a}{r}$입니다. $n \ge 1$이고 $a < r$이면 $c_n > 0$인 항이 순감소하므로 부등호가 엄격합니다.
:::
