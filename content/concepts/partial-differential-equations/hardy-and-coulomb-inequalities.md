---
title: 하디 부등식과 쿨롱 부등식
title_en: Hardy and Coulomb Inequalities
aliases: [하디 부등식, 쿨롱 부등식, 불확정성 원리 보조정리, Hardy inequality, Coulomb inequality, uncertainty principle lemma]
kind: theorem
field: partial-differential-equations
msc: ["26D10", "46E35", "35J10", "81Q10"]
level: grad
summary: 함수를 원점까지의 거리로 나눈 것의 크기를 기울기의 크기로 누르는 두 부등식을 가장 좋은 상수와 함께 증명한다. 이것으로 원점에서 한없이 깊어지는 퍼텐셜의 에너지가 아래로 유계인지를 판정하고, 역제곱 퍼텐셜에서 그 경계가 되는 값을 구한다.
requires: [complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, logarithmic-cutoffs-at-a-point, weak-derivatives-of-classical-functions, poincare-wirtinger-inequality-on-a-box, zero-derivative-on-connected-open-set, polar-coordinates-in-rn, bound-states-by-the-birman-schwinger-method]
proof: full
sources:
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "Section 7, 식 (7.19) (p.64), (7.26) (p.67), Proposition 7.7 (1) 의 (7.34) 와 Remark 2 (p.68), 부록의 식 (A.13) (p.182)"
    checked: original
    note: "출처의 연산자에는 ½ 이 없어서, 이 항목의 (5)의 경계값 1/8 은 출처에서는 n = 3 일 때 1/4 이다. (7.26)은 (6)의 반직선의 부등식이고, (7.19)는 3차원, (7.34)는 여러 차원의 부등식이며 상수가 가장 좋다는 것은 Remark 2 에 있다. 차를 제곱의 적분으로 적는 (A.13)은 n = 3 일 때 (1)의 증명에 쓴 등식과 같다. (2), (3)과 (4)의 등호, 그리고 모든 함수로 넓히는 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$ 이상인 정수이고 $r = \lVert x \rVert$이다. $\mathbf{L}^2 = \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$, $\mathbf{H}^1 = \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$, $J$, $\mathsf{D}_j$, $\lVert \mathsf{D}u \rVert$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. $r^{-1}u$, $r^{-1/2}u$와 "$\mathbf{L}^2$에 있다"는 말은 원점을 뺀 곳에서 정해진 함수를 곱하는 것으로서 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다.

다음이 성립한다.

1. (**하디 부등식**) $n \ge 3$이고 $c_n = \frac{n - 2}{2}$라 하자. 모든 $u \in \mathbf{H}^1$에서 $r^{-1}u$가 $\mathbf{L}^2$에 있고
   $$
   c_n^2\,\lVert r^{-1}u \rVert^2 \le \lVert \mathsf{D}u \rVert^2
   $$
   이다.
2. (**쿨롱 부등식**) 모든 $u \in \mathbf{H}^1$에서 $r^{-1/2}u$가 $\mathbf{L}^2$에 있고, 모든 실수 $b$에서
   $$
   \begin{aligned}
   &\sum_{j=1}^{n}\Bigl\lVert \mathsf{D}_ju + b\,\frac{x_j}{r}u \Bigr\rVert^2 \\
   &\ = \lVert \mathsf{D}u \rVert^2 + b^2\lVert u \rVert^2 \\
   &\qquad - b(n - 1)\lVert r^{-1/2}u \rVert^2
   \end{aligned}
   $$
   이다. 따라서
   $$
   (n - 1)\lVert r^{-1/2}u \rVert^2 \le 2\,\lVert u \rVert\,\lVert \mathsf{D}u \rVert
   $$
   이다. $n = 3$이면 $\lVert r^{-1/2}u \rVert^2 = \langle r^{-1}u, u \rangle \le \lVert u \rVert\,\lVert \mathsf{D}u \rVert$이다.
3. (**원점은 빼도 된다**) $C_c^\infty(\mathbb{R}^n - \{0\}; \mathbb{C})$의 원소가 주는 원소 전체는 $\mathbf{H}^1$에서 조밀하다.
4. (**상수와 등호**)
   - (i) (1)의 $c_n^2$을 더 큰 수로 바꿀 수 없다. $u \ne 0$이면 (1)의 등호는 성립하지 않는다.
   - (ii) $b > 0$이고 $u \in \mathbf{H}^1$이라 하자. 모든 $j$에서 $\mathsf{D}_ju = -b\frac{x_j}{r}u$인 것은 정확히 $u$가 $e^{-br}$의 상수배가 주는 원소일 때이다. 이런 $u$에서 (2)의 부등식의 등호가 성립한다.
5. (**역제곱 퍼텐셜**) $n = 3$이라 하자.
   - (i) $V : \mathbb{R}^3 - \{0\} \to \mathbb{R}$가 연속이고 실수 $C$가 있어 $-\frac{1}{8r^2} \le V(x) \le C(1 + \frac{1}{r^2})$이면 모든 $u \in \mathbf{H}^1$에서
     $$
     \tfrac12\lVert \mathsf{D}u \rVert^2 + \int_{\mathbb{R}^3}V|u|^2 \ge 0
     $$
     이다. 적분은 $|V|^{1/2}u$의 노름으로 정한다.
   - (ii) 실수 $\gamma$에 대하여 $q_\gamma(u) = \frac12\lVert \mathsf{D}u \rVert^2 - \gamma\lVert r^{-1}u \rVert^2$이라 하자. $\gamma \le \frac18$이면 모든 $u \in \mathbf{H}^1$에서 $q_\gamma(u) \ge 0$이고, $\gamma > \frac18$이면 $\lVert u \rVert = 1$인 $u \in \mathbf{H}^1$에 걸친 $q_\gamma(u)$의 하한은 $-\infty$이다.
6. (**반직선**) $v : [0, \infty) \to \mathbb{C}$가 연속이고 $v(0) = 0$이며 $(0, \infty)$에서 연속미분가능하고 $\int_0^\infty|v'|^2 < \infty$이면
   $$
   \frac14\int_0^\infty\frac{|v|^2}{r^2}\,dr \le \int_0^\infty|v'|^2\,dr
   $$
   이다.

(5)의 (i)에서 $V = V_+ - V_-$를 양의 부분과 음의 부분으로 나누면 $\int V|u|^2$은 $\lVert V_+^{1/2}u \rVert^2 - \lVert V_-^{1/2}u \rVert^2$을 뜻한다.
:::

:::english
Let $n \ge 2$, $r = \lVert x \rVert$, and let $r^{-1}u$, $r^{-1/2}u$ be products with functions defined off the origin.

1. (**Hardy inequality**) For $n \ge 3$ and $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$, $r^{-1}u \in \mathbf{L}^2$ and $\bigl(\frac{n-2}{2}\bigr)^2\lVert r^{-1}u \rVert^2 \le \lVert \mathsf{D}u \rVert^2$.
2. (**Coulomb inequality**) For $u \in \mathbf{H}^1$ and real $b$, $\sum_j\lVert \mathsf{D}_ju + b\frac{x_j}{r}u \rVert^2 = \lVert \mathsf{D}u \rVert^2 + b^2\lVert u \rVert^2 - b(n-1)\lVert r^{-1/2}u \rVert^2$; hence $(n-1)\lVert r^{-1/2}u \rVert^2 \le 2\lVert u \rVert\,\lVert \mathsf{D}u \rVert$.
3. (**The origin may be removed**) Test functions supported away from $0$ are dense in $\mathbf{H}^1$.
4. (**Constants and equality**) The constant in (1) is optimal and never attained by $u \ne 0$. For $b > 0$, $\mathsf{D}_ju = -b\frac{x_j}{r}u$ for all $j$ exactly when $u$ is a multiple of $e^{-br}$; these give equality in (2).
5. (**Inverse square potentials**) For $n = 3$, $V \ge -\frac{1}{8r^2}$ (with an upper bound $C(1 + r^{-2})$) implies that the energy is nonnegative. For $q_\gamma(u) = \frac12\lVert \mathsf{D}u \rVert^2 - \gamma\lVert r^{-1}u \rVert^2$: $q_\gamma \ge 0$ if $\gamma \le \frac18$, while $q_\gamma$ is unbounded below on unit vectors if $\gamma > \frac18$.
6. (**Half-line**) If $v(0) = 0$ and $v'$ is square integrable, then $\frac14\int_0^\infty|v|^2r^{-2}\,dr \le \int_0^\infty|v'|^2\,dr$.
:::

## 직관

전자를 원자핵 가까이 밀어 넣으면 퍼텐셜 에너지는 한없이 낮아집니다. 그런데도 원자가 무너지지 않는 까닭은 좁은 곳에 가둔 파동의 기울기가 커지기 때문입니다. 너비가 $\delta$인 파동의 운동에너지는 $\delta^{-2}$의 크기입니다. 쿨롱 퍼텐셜 에너지는 $-\delta^{-1}$의 크기여서, $\delta$가 작아지면 운동에너지가 이깁니다.

퍼텐셜이 $-\frac{\gamma}{r^2}$이면 두 에너지의 크기가 똑같이 $\delta^{-2}$입니다. 그때는 상수의 크기가 승부를 가릅니다. 하디 부등식은 바로 그 경계를 알려 줍니다. 3차원에서 경계는 $\gamma = \frac18$입니다. 이것을 넘으면 파동을 좁힐수록 에너지가 끝없이 내려가고, 가장 낮은 상태가 없습니다.

증명의 요령은 하나입니다. 제곱은 $0$ 이상이라는 것을 알맞은 제곱에 쓰고, 가운데 항을 부분적분합니다.

## 증명

:::idea
원점 둘레에서 $0$인 함수로 먼저 증명한다. $\sum_j|\partial_j\varphi + g_j\varphi|^2$을 펼치면 가운데 항이 $|\varphi|^2$의 도함수가 되어 부분적분할 수 있다. 일반의 $u$는 (3)의 조밀성과 곱하는 작용소가 닫혀 있다는 것으로 얻는다.
:::

:::hint
$\sum_j\partial_j(x_jr^{-2}) = (n - 2)r^{-2}$이고 $\sum_j\partial_j(x_jr^{-1}) = (n - 1)r^{-1}$이다.
:::

:::hint
(4)의 (i)에서는 $r < 1$일 때 $r^{-c_n+\varepsilon}$이고 $r \ge 1$일 때 $r^{-n}$인 함수를 넣는다.
:::

:::proof
**3의 증명.** $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$가 주는 원소는 $\mathbf{H}^1$에서 조밀하다(복소수값 소볼레프 공간의 (5)의 (ii)). $\varphi$가 공 $B = B(0, R)$ 밖에서 $0$이라 하자. $n \ge 2$이므로 [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해, $\varphi$가 $B$에서 주는 원소는 $\mathbf{H}^1(B)$의 노름으로 $C_c^\infty(B - \{0\})$의 원소로 얼마든지 가까이 갈 수 있다. 실수부와 허수부에 따로 쓴다.

**2의 증명.** $\varphi \in C_c^\infty(\mathbb{R}^n - \{0\}; \mathbb{C})$라 하자. $r > 0$인 곳에서
$$
\begin{aligned}
&\sum_j\Bigl|\partial_j\varphi + b\frac{x_j}{r}\varphi\Bigr|^2 \\
&\ = |\partial\varphi|^2 + b^2|\varphi|^2 + b\sum_j\frac{x_j}{r}\partial_j|\varphi|^2
\end{aligned}
$$
이다. $|\partial\varphi|^2 = \sum_j|\partial_j\varphi|^2$이다. 마지막 항은
$$
b\sum_j\partial_j\Bigl(\frac{x_j}{r}|\varphi|^2\Bigr) - \frac{b(n - 1)}{r}|\varphi|^2
$$
이고, 원점 둘레에서 $0$인 $C_c^\infty$ 함수의 편도함수의 적분은 $0$이다. 적분하면 $u = J\varphi$에서 등식을 얻는다. $\varphi \ne 0$일 때 왼쪽이 $0$ 이상이라는 것에 $b = \lVert \mathsf{D}u \rVert / \lVert u \rVert$를 넣으면 부등식을 얻는다.

$u \in \mathbf{H}^1$이라 하자. (3)에 의해 이런 $\varphi_m$이 있어 $u_m = J\varphi_m$은 $\mathbf{H}^1$에서 $u$로 수렴한다. 부등식을 $u_m - u_l$에 쓰면 $(r^{-1/2}u_m)$은 코시 수열이다. 곱하는 작용소는 닫혀 있으므로(유계가 아닌 함수를 𝐋² 에서 곱하기의 (3)의 (ii)) $r^{-1/2}u$가 $\mathbf{L}^2$에 있고 $r^{-1/2}u_m$의 극한이다. $\frac{x_j}{r}$는 유계이므로 등식과 부등식의 양쪽도 모두 수렴한다. $n = 3$일 때의 등식 $\lVert r^{-1/2}u \rVert^2 = \langle r^{-1}u, u \rangle$은 (1)과 같은 항목의 (2)의 (v), (3)의 (iii)에서 나온다.

**1의 증명.** 같은 방법으로 $c = c_n$일 때
$$
\begin{aligned}
&\sum_j\Bigl|\partial_j\varphi + c\frac{x_j}{r^2}\varphi\Bigr|^2 \\
&\ = |\partial\varphi|^2 + \frac{c^2}{r^2}|\varphi|^2 \\
&\qquad + c\sum_j\frac{x_j}{r^2}\partial_j|\varphi|^2
\end{aligned}
$$
를 적분하면, 마지막 항의 적분은 $-c(n - 2)\int r^{-2}|\varphi|^2 = -2c^2\int r^{-2}|\varphi|^2$이므로
$$
\begin{aligned}
&\sum_j\Bigl\lVert \mathsf{D}_ju + c\frac{x_j}{r^2}u \Bigr\rVert^2 \\
&\ = \lVert \mathsf{D}u \rVert^2 - c^2\lVert r^{-1}u \rVert^2 \quad \text{(가)}
\end{aligned}
$$
이다. $c > 0$이므로 부등식을 얻고, 극한을 보내는 것은 2의 증명과 같다. $\lvert\frac{x_j}{r^2}\rvert \le \frac1r$이므로 (가)도 모든 $u \in \mathbf{H}^1$에서 성립한다.

**4의 증명.** (ii) $f = e^{-br}$은 연속이고 원점 밖에서 연속미분가능하며 $\partial_jf = -b\frac{x_j}{r}f$이다. 둘은 제곱적분가능하므로 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (3)의 (ii)에 의해 $Jf \in \mathbf{H}^1$이고 $\mathsf{D}_jJf = -b\frac{x_j}{r}Jf$이다.

거꾸로 $u$가 이 식을 만족한다고 하자. $Q$가 닫힌 상자이고 원점을 품지 않으면, $Q$의 안쪽에서 $e^{br}$은 유계인 도함수를 갖는 매끄러운 함수이므로 곱의 미분법에 의해 $w = e^{br}u$의 약한 도함수는 모두 $0$이다. 따라서 $w$는 $Q$에서 상수이다([[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (3)의 (i)을 실수부와 허수부에 쓴다). 겹치는 두 상자에서 상수는 같으므로, 점마다 그 둘레의 상자에서의 상수를 대응시킨 함수는 $\mathbb{R}^n - \{0\}$에서 잘 정의되고 도함수가 $0$이다. $n \ge 2$여서 $\mathbb{R}^n - \{0\}$은 연결이므로 이 함수는 상수 $\beta$이다([[zero-derivative-on-connected-open-set|전미분이 0 이면 상수]]의 (4)). 곧 $u = \beta Jf$이다.

이런 $u \ne 0$에서는 (2)의 등식의 왼쪽이 $0$이다. $\lVert \mathsf{D}u \rVert = b\lVert u \rVert$이므로 $(n - 1)\lVert r^{-1/2}u \rVert^2 = 2b\lVert u \rVert^2 = 2\lVert u \rVert\,\lVert \mathsf{D}u \rVert$이다.

(i) 등호가 성립하면 (가)의 왼쪽이 $0$이므로 $\mathsf{D}_ju = -c\frac{x_j}{r^2}u$이다. 위와 같이 하면 $r^cu$가 상수 $\beta$이다. $r^{-2c} = r^{-(n-2)}$은 $r > 1$에서 적분이 유한하지 않으므로([[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)의 (ii)) $\beta = 0$이다.

$0 < \varepsilon < c$라 하자. $r < 1$에서 $r^{-c+\varepsilon}$, $r \ge 1$에서 $r^{-n}$인 함수 $f_\varepsilon$은 원점 밖에서 연속이고, 이미 아는 함수의 약한 도함수의 (2)의 (i)과 (3)의 (i)에 의해 $\mathbf{H}^1$의 원소를 준다. $n\kappa_n$을 단위구면의 넓이라 하면
$$
\begin{aligned}
\frac{\lVert r^{-1}f_\varepsilon \rVert^2}{n\kappa_n} &= \frac{1}{2\varepsilon} + \frac{1}{n + 2}, \\
\frac{\lVert \mathsf{D}f_\varepsilon \rVert^2}{n\kappa_n} &= \frac{(c - \varepsilon)^2}{2\varepsilon} + \frac{n^2}{n + 2}
\end{aligned}
$$
이고, $\varepsilon \to 0$일 때 아래를 위로 나눈 것은 $c^2$으로 간다.

**5의 증명.** $n = 3$이면 $c_3^2 = \frac14$이므로 $\frac12\lVert \mathsf{D}u \rVert^2 \ge \frac18\lVert r^{-1}u \rVert^2$이다. (i)에서는 $V_-^{1/2} \le \frac{1}{\sqrt8\,r}$이므로 $\lVert V_-^{1/2}u \rVert^2 \le \frac18\lVert r^{-1}u \rVert^2$이다. $V_+^{1/2}u$가 $\mathbf{L}^2$에 있는 것은 위쪽의 가정에서 나온다. (ii)의 앞부분도 같다. $\gamma > \frac18$이면 (4)의 (i)에 의해 $q_\gamma(u) < 0$이고 $\lVert u \rVert = 1$인 $u \in \mathbf{H}^1$이 있다. $\lambda > 0$에 대하여 $u_\lambda(x) = \lambda^{3/2}u(\lambda x)$라 하면 $\lVert u_\lambda \rVert = 1$이고 $q_\gamma(u_\lambda) = \lambda^2q_\gamma(u)$이다. $\lambda \to \infty$로 보낸다.

**6의 증명.** $0 < a < R$라 하자.
$$
\begin{aligned}
0 &\le \int_a^R\Bigl|v' - \frac{v}{2r}\Bigr|^2dr \\
&= \int_a^R|v'|^2 + \frac14\int_a^R\frac{|v|^2}{r^2} \\
&\qquad - \int_a^R\frac{(|v|^2)'}{2r}
\end{aligned}
$$
이고, 마지막 적분을 부분적분하면 $\frac{|v(R)|^2}{2R} - \frac{|v(a)|^2}{2a} + \frac12\int_a^R\frac{|v|^2}{r^2}$이다. 따라서
$$
\begin{aligned}
&\frac14\int_a^R\frac{|v|^2}{r^2}\,dr \\
&\quad \le \int_a^R|v'|^2\,dr + \frac{|v(a)|^2}{2a}
\end{aligned}
$$
이다. $v(0) = 0$이므로 코시–슈바르츠 부등식에 의해 $|v(a)|^2 \le a\int_0^a|v'|^2$이고, $a \to 0$일 때 마지막 항은 $0$으로 간다. $R \to \infty$로 보낸다.
:::

:::remark[어느 부등식을 골라야 합니까?]
퍼텐셜이 원점에서 $\frac1r$의 빠르기로 깊어지면 (2)를 씁니다. 그러면 $\lVert r^{-1/2}u \rVert^2$이 운동에너지의 아주 작은 몫과 $\lVert u \rVert^2$의 큰 배수로 눌리므로, 상수의 크기를 따질 필요가 없습니다. $\frac{1}{r^2}$의 빠르기이면 (1)을 쓰고 상수를 확인해야 합니다. 그보다 빠르게 깊어지는 $-r^{-3}$ 같은 퍼텐셜에는 둘 다 쓸 수 없고, (5)의 (ii)와 같은 늘이기로 에너지가 아래로 유계가 아님을 보일 수 있습니다.
:::

## 예시와 반례

:::example[수소 원자의 가장 낮은 에너지]
$n = 3$이고 퍼텐셜이 $-\frac1r$일 때, (2)에서 $b = 1$로 놓으면
$$
\begin{aligned}
&\tfrac12\lVert \mathsf{D}u \rVert^2 - \lVert r^{-1/2}u \rVert^2 \\
&\quad \ge -\tfrac12\lVert u \rVert^2
\end{aligned}
$$
입니다. 등호는 $u = e^{-r}$에서 성립합니다. 미분방정식을 풀지 않고 가장 낮은 에너지 $-\frac12$을 얻었습니다.
:::

:::example[가우스 함수로 재어 보기]
$n = 3$이고 $u = e^{-r^2/2}$이면 $\lVert u \rVert^2 = \pi^{3/2}$, $\lVert \mathsf{D}u \rVert^2 = \frac32\pi^{3/2}$, $\lVert r^{-1}u \rVert^2 = 2\pi^{3/2}$, $\lVert r^{-1/2}u \rVert^2 = 2\pi$입니다. (1)은 $\frac12 \le \frac32$가 되고, (2)를 $\lVert u \rVert\lVert \mathsf{D}u \rVert$로 나눈 비는 $\frac{2}{\sqrt{\pi}}\sqrt{\frac23}$, 곧 약 $0.921$입니다. 쿨롱 부등식은 가우스 함수에서도 등호에 가깝습니다.
:::

:::counterexample[2차원의 하디 부등식은 없습니다]
$n = 2$이면 $c_n = 0$이어서 (1)은 아무것도 말하지 않습니다. 상수를 다른 양수로 바꾸어도 성립하지 않습니다. 원점 둘레에서 $1$인 $\varphi \in C_c^\infty(\mathbb{R}^2)$이면 $\int\frac{|\varphi|^2}{r^2} = \infty$입니다. 반면에 (2)는 $n = 2$에서도 쓸 수 있습니다.
:::

:::counterexample[반직선에서 $v(0) = 0$을 빼면]
$[0, 1]$에서 $v = 1$이고 멀리서 $0$인 매끄러운 함수를 잡으면 $\int_0^\infty|v'|^2$은 유한하지만 $\int_0^\infty\frac{|v|^2}{r^2} = \infty$입니다.
:::

## 확인 질문

:::check[4차원에서 (1)의 상수는 얼마이고, 역제곱 퍼텐셜의 경계는 얼마입니까?]
$c_4^2 = 1$입니다. $\frac12\lVert \mathsf{D}u \rVert^2 \ge \frac12\lVert r^{-1}u \rVert^2$이므로 경계는 $\gamma = \frac12$입니다. 차원이 높으면 원점 둘레의 부피가 작아 파동이 원점에 모이기 어렵고, 그만큼 센 퍼텐셜도 견딥니다.
:::

:::check[(5)의 (i)의 퍼텐셜을 유계라고 하면, 음의 고윳값이 있을 수 있습니까?]
없습니다. $u$가 고윳값 $E$의 [[bound-states-by-the-birman-schwinger-method|묶인 상태]]이면 $E\lVert u \rVert^2 = \frac12\lVert \mathsf{D}u \rVert^2 + \int V|u|^2 \ge 0$입니다. 3차원에서는 얕은 우물이 아무것도 묶지 못할 수 있습니다. 1차원이나 2차원의 우물은 아무리 얕아도 음의 고윳값을 하나 이상 갖는다는 것과 대조됩니다.
:::
