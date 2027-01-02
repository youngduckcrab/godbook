---
title: 비리얼 등식과 폭발
title_en: The Virial Identity and Blow-Up
aliases: [비리얼 등식, 비선형 슈뢰딩거 방정식의 폭발, 글래시의 논법, virial identity, Glassey argument, blow-up for NLS]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35B44"]
level: grad
summary: 해의 제곱에 거리의 제곱을 곱해 적분한 양은 두 번 미분하면 에너지로 적힌다. 모이는 쪽에서 거듭제곱이 충분히 크고 에너지가 음수이면 이 양이 유한한 시각에 음수가 되어야 하므로 해가 그 전에 폭발한다. 미분할 때마다 필요한 극한을 자르는 함수로 정당하게 만든다.
requires: [local-existence-for-the-nonlinear-schrodinger-equation, conservation-laws-of-the-nonlinear-schrodinger-equation, global-solutions-of-the-nonlinear-schrodinger-equation, solitons-of-the-nonlinear-schrodinger-equation, multiplication-by-unbounded-functions-in-l2, complex-l2-and-sobolev-spaces, uniform-convergence-and-integral]
proof: full
sources:
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, p.1; 2절, p.10–12"
    checked: original
    note: "1절은 n = 3 인 세제곱 방정식의 비리얼 등식을, 2절의 증명 안(p.12)은 일반적인 거듭제곱의 등식을 적고, 주 2.3(p.10)은 에너지가 음수이고 분산이 유한하면 폭발한다는 것을 표준적인 논법으로 언급한다. 예시 '양의 에너지로도 폭발한다'는 그 주와 정리 2.1 의 뒷부분과 같은 발상이다. 정리 2.1 의 조건은 바닥상태의 양으로 적은 것이고 (4)의 (iii)은 처음값의 분산과 그 미분으로 적은 것이다. 방정식에 1/2 이 없어 시간의 단위가 다르다. 자르는 함수로 등식을 정당하게 만드는 증명과 (5), (6)은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $\sigma$는 자연수, $\kappa$는 실수이고 $s > \frac n2$, $s \ge 1$이다. 최대 해와 $T_\pm$, $f_u$는 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]의 것, 에너지 $\mathcal{E}$와 운동량 $\mathsf{P}_j$는 [[conservation-laws-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 보존 법칙]]의 것이다. 함수 $x_j$와 $\lVert x \rVert$를 곱한 $x_ju$, $\lVert x \rVert u$와 "$\mathbf{L}^2$에 있다"는 말은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 것이다. $u$는 처음값이 $u_0 \in \mathbf{H}^s$인 최대 해이고 $\lVert x \rVert u_0$이 $\mathbf{L}^2$에 있다고 하자.

다음이 성립한다.

1. (**무게가 유지된다**) 모든 $t \in (T_-, T_+)$에서 $\lVert x \rVert u(t)$가 $\mathbf{L}^2$에 있고
   $$
   \begin{aligned}
   &\lVert\,\lVert x \rVert u(t)\,\rVert \le \lVert\,\lVert x \rVert u_0\,\rVert \\
   &\quad + \Bigl|\int_0^t\lVert \mathsf{D}u(\tau) \rVert\,d\tau\Bigr|
   \end{aligned}
   $$
   이며, $t$를 $x_ju(t)$로 보내는 함수는 $\mathbf{L}^2$에서 연속이다. 또
   $$
   \begin{aligned}
   &\langle x_ju(t), u(t) \rangle \\
   &\quad = \langle x_ju_0, u_0 \rangle + t\,\mathsf{P}_j(u_0)
   \end{aligned}
   $$
   이다.
2. (**첫 도함수**) $G(t) = \lVert\,\lVert x \rVert u(t)\,\rVert^2$으로 정한 $G$는 연속미분가능하고
   $$
   G'(t) = 2\sum_{j=1}^{n}\operatorname{Im}\langle \mathsf{D}_ju(t), x_ju(t) \rangle
   $$
   이다.
3. (**비리얼 등식**) $G'$은 연속미분가능하고
   $$
   \begin{aligned}
   &G''(t) = 2\lVert \mathsf{D}u(t) \rVert^2 \\
   &\quad + \frac{2\kappa n\sigma}{\sigma + 1}\int|f_{u(t)}|^{2\sigma+2} \\
   &\ = 4\mathcal{E}(u_0) \\
   &\quad + \frac{2\kappa(n\sigma - 2)}{\sigma + 1}\int|f_{u(t)}|^{2\sigma+2}
   \end{aligned}
   $$
   이다. 적분은 $\mathbb{R}^n$ 위의 것이다.
4. (**폭발**) $\kappa < 0$, $n\sigma \ge 2$, $u_0 \ne 0$이라 하자. 다음 가운데 하나가 성립하면 $T_+ < \infty$이다.
   - (i) $\mathcal{E}(u_0) < 0$이다.
   - (ii) $\mathcal{E}(u_0) = 0$이고 $G'(0) < 0$이다.
   - (iii) $\mathcal{E}(u_0) > 0$, $G'(0) < 0$이고 $G'(0)^2 > 8\mathcal{E}(u_0)G(0)$이다.
5. (**시각의 위 한계**) (4)에서 $T_+$는 $G(0) + G'(0)t + 2\mathcal{E}(u_0)t^2 = 0$의 가장 작은 양의 근 이하이다.
6. (**그런 처음값**) $\kappa < 0$이고 $0 \ne z \in \mathbf{H}^s$이며 $\lVert x \rVert z$가 $\mathbf{L}^2$에 있으면,
   $$
   c^{2\sigma} > \frac{(\sigma + 1)\lVert \mathsf{D}z \rVert^2}{2|\kappa|\int|f_z|^{2\sigma+2}}
   $$
   인 모든 $c > 0$에서 $\mathcal{E}(cz) < 0$이다.
7. (**1차원에서 무엇이 발산하는가**) $n = 1$이고 $T_+ < \infty$이면 $t \to T_+$일 때 $\lVert \mathsf{D}u(t) \rVert \to \infty$이다. 이것은 $\lVert x \rVert u_0$에 대한 가정 없이 성립한다.
:::

:::english
Let $n$, $\sigma$ be natural numbers, $\kappa$ real, $s > \frac n2$ and $s \ge 1$. Maximal solutions, $T_\pm$ and $f_u$ are as in the entry on local existence, the energy $\mathcal{E}$ and the momentum $\mathsf{P}_j$ as in the entry on conservation laws. The products $x_ju$, $\lVert x \rVert u$ and the phrase "is in $\mathbf{L}^2$" are those of the entry on multiplication by unbounded functions. Let $u$ be the maximal solution with initial value $u_0 \in \mathbf{H}^s$, and let $\lVert x \rVert u_0$ be in $\mathbf{L}^2$.

1. (**The weight persists**) For all $t \in (T_-, T_+)$, $\lVert x \rVert u(t)$ is in $\mathbf{L}^2$ and $\lVert\,\lVert x \rVert u(t)\,\rVert \le \lVert\,\lVert x \rVert u_0\,\rVert + \bigl|\int_0^t\lVert \mathsf{D}u(\tau) \rVert\,d\tau\bigr|$, and the function taking $t$ to $x_ju(t)$ is continuous in $\mathbf{L}^2$. Moreover $\langle x_ju(t), u(t) \rangle = \langle x_ju_0, u_0 \rangle + t\,\mathsf{P}_j(u_0)$.
2. (**First derivative**) $G(t) = \lVert\,\lVert x \rVert u(t)\,\rVert^2$ is continuously differentiable and $G'(t) = 2\sum_{j=1}^{n}\operatorname{Im}\langle \mathsf{D}_ju(t), x_ju(t) \rangle$.
3. (**Virial identity**) $G'$ is continuously differentiable and $G''(t) = 2\lVert \mathsf{D}u(t) \rVert^2 + \frac{2\kappa n\sigma}{\sigma + 1}\int|f_{u(t)}|^{2\sigma+2} = 4\mathcal{E}(u_0) + \frac{2\kappa(n\sigma - 2)}{\sigma + 1}\int|f_{u(t)}|^{2\sigma+2}$. The integrals are over $\mathbb{R}^n$.
4. (**Blow-up**) Let $\kappa < 0$, $n\sigma \ge 2$ and $u_0 \ne 0$. If one of the following holds, then $T_+ < \infty$.
   - (i) $\mathcal{E}(u_0) < 0$.
   - (ii) $\mathcal{E}(u_0) = 0$ and $G'(0) < 0$.
   - (iii) $\mathcal{E}(u_0) > 0$, $G'(0) < 0$ and $G'(0)^2 > 8\mathcal{E}(u_0)G(0)$.
5. (**Upper bound for the time**) In (4), $T_+$ is at most the smallest positive root of $G(0) + G'(0)t + 2\mathcal{E}(u_0)t^2 = 0$.
6. (**Such initial values**) If $\kappa < 0$, $0 \ne z \in \mathbf{H}^s$ and $\lVert x \rVert z$ is in $\mathbf{L}^2$, then $\mathcal{E}(cz) < 0$ for every $c > 0$ with $c^{2\sigma} > \frac{(\sigma + 1)\lVert \mathsf{D}z \rVert^2}{2|\kappa|\int|f_z|^{2\sigma+2}}$.
7. (**What diverges in one dimension**) If $n = 1$ and $T_+ < \infty$, then $\lVert \mathsf{D}u(t) \rVert \to \infty$ as $t \to T_+$. This holds without the assumption on $\lVert x \rVert u_0$.
:::

## 직관

$|u|^2$을 질량이 퍼져 있는 구름이라 보면 $G$는 원점에서 잰 관성모멘트입니다. 구름이 퍼지면 커지고 모이면 작아지며, 무엇보다 음수가 될 수 없습니다.

퍼텐셜 속에서 움직이는 물체들의 관성모멘트를 두 번 미분하면 에너지와 퍼텐셜 에너지로 적힌다는 것을 [[virial-and-lagrange-jacobi|비리얼 정리와 라그랑주–야코비 항등식]]에서 보았습니다. 비선형항의 에너지는 구름을 $\lambda$배로 늘이면 $\lambda^{-n\sigma}$배가 되므로, 그 항등식의 차수 $d$에 $-n\sigma$를 넣은 것이 바로 (3)입니다. $d = -2$가 특별했듯이 여기서도 $n\sigma = 2$가 특별합니다. 그때 $G''$은 상수 $4\mathcal{E}$이고 $G$는 시간의 이차함수입니다.

$\kappa < 0$이고 $n\sigma \ge 2$이면 $G'' \le 4\mathcal{E}$입니다. 에너지가 음수이면 $G$는 위로 던진 공처럼 아래로 휘는 포물선보다 아래에 있습니다. 공은 언젠가 땅에 닿습니다. 그런데 $G$는 $0$이 될 수 없습니다. 그러니 그 시각까지 해가 살아 있다는 가정이 틀린 것입니다.

이 증명은 무슨 일이 일어나는지는 보여 주지 않습니다. 해가 어떤 모양으로 어디에 모이는지, $T_+$가 포물선의 근과 얼마나 가까운지 말하지 않습니다. 아래의 첫 예에서처럼 $G$가 $0$이 되기 훨씬 전에 폭발하기도 합니다.

계산 자체는 $G$를 두 번 미분하고 부분적분하는 것입니다. 어려운 곳은 그 계산이 허락되는가입니다. $\lVert x \rVert^2$이 유계가 아니므로 $G$가 유한한지부터 보여야 하고, $s = 1$이면 $u$의 두 번째 도함수가 $\mathbf{L}^2$에 없습니다. 그래서 무게를 먼 곳에서 누르고, 해를 매끄러운 해로 바꾸어 계산한 뒤, 미분한 식이 아니라 적분한 식에서 두 극한을 차례로 보냅니다.

## 증명

:::idea
무게 $\lVert x \rVert^2$을 $\lVert x \rVert^2e^{-2\varepsilon\lVert x \rVert^2}$으로 바꾸어 미분한다. 두 식을 시간으로 적분한 꼴로 적으면 그 안의 항이 모두 $\mathbf{H}^1$의 노름과 크기의 상한으로 눌리므로, 매끄러운 해의 식이 모든 해로 옮겨지고 그다음에 $\varepsilon \to 0$으로 보낼 수 있다.
:::

:::hint
$g$가 유계인 실수값 함수이면 $\langle gu, u \rangle$의 도함수에서 비선형항은 사라진다. 남는 것은 $\sum_j\operatorname{Im}\langle \mathsf{D}_ju, (\partial_jg)u \rangle$이다.
:::

:::hint
$|\partial g| \le 2\sqrt g$이면 $\sqrt{\langle gu, u \rangle}$의 도함수는 $\lVert \mathsf{D}u \rVert$ 이하이다.
:::

:::hint
벡터장 $b$에 대한 $Tu = \sum_j(2b_j\mathsf{D}_ju + (\partial_jb_j)u)$는 $\langle Tu, v \rangle = -\langle u, Tv \rangle$를 만족한다.
:::

:::proof
"존재 항목"은 [[local-existence-for-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 짧은 시각의 해]]이다. 시간을 뒤집으면 음의 시각의 결론이 나오므로 $0 \le t < T_+$만 본다. 시간의 적분이 들어간 식에서 $t$는 이런 수이다.

**1단계. 자른 무게의 두 식.** $g : \mathbb{R}^n \to \mathbb{R}$와 $b_1, \dots, b_n : \mathbb{R}^n \to \mathbb{R}$가 매끄럽고, $g$, $b_j$와 그 모든 편도함수가 유계라 하자. $\operatorname{div}b = \sum_j\partial_jb_j$이고
$$
Z_b(v) = 2\sum_{j=1}^{n}\operatorname{Im}\langle \mathsf{D}_jv, b_jv \rangle
$$
로 쓴다($v \in \mathbf{H}^1$). 이때
$$
\begin{aligned}
&\langle gu(t), u(t) \rangle - \langle gu_0, u_0 \rangle \\
&\ = \int_0^t\sum_j\operatorname{Im}\langle \mathsf{D}_ju, (\partial_jg)u \rangle\,d\tau
\end{aligned}
\quad (A)
$$
$$
\begin{aligned}
(B)\quad &Z_b(u(t)) - Z_b(u_0) \\
&\ = \int_0^tR_b(u)\,d\tau, \\
&R_b(v) = \\
&\ 2\sum_{j,k}\operatorname{Re}\langle (\partial_kb_j)\mathsf{D}_kv, \mathsf{D}_jv \rangle \\
&\quad - \frac12\langle (\operatorname{lap}\operatorname{div}b)v, v \rangle \\
&\quad + \frac{2\kappa\sigma}{\sigma + 1}\int(\operatorname{div}b)|f_v|^{2\sigma+2}
\end{aligned}
$$
임을 보인다.

(가) *$s \ge 2$인 경우.* $u$는 $\mathbf{L}^2$에서 C¹이고 $u' = -iB$, $B = -\frac12\operatorname{lap}u + \mathsf{N}(u)$이다(존재 항목의 (5)의 (ii)). $g$가 실수값이므로
$$
\begin{aligned}
\frac{d}{dt}\langle gu, u \rangle &= 2\operatorname{Re}\langle -iB, gu \rangle \\
&= 2\operatorname{Im}\langle B, gu \rangle
\end{aligned}
$$
이다. $\langle \mathsf{N}(u), gu \rangle = \kappa\int g|f_u|^{2\sigma+2}$은 실수이다. 부분적분과 곱의 미분([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (6)의 (ii), (7)의 (iv))에 의해
$$
\begin{aligned}
&-\operatorname{Im}\langle \operatorname{lap}u, gu \rangle \\
&\ = \sum_j\operatorname{Im}\langle \mathsf{D}_ju, g\mathsf{D}_ju + (\partial_jg)u \rangle
\end{aligned}
$$
이고 $\langle \mathsf{D}_ju, g\mathsf{D}_ju \rangle$는 실수이므로 적분하면 $(A)$이다.

$v \in \mathbf{H}^1$에 대하여 $Tv = \sum_j(2b_j\mathsf{D}_jv + (\partial_jb_j)v)$로 두면 같은 두 성질에서 $\langle Tv, w \rangle = -\langle v, Tw \rangle$이다($v, w \in \mathbf{H}^1$). $w = v$로 두면 $\langle Tv, v \rangle$의 실수부는 $0$이고 허수부는 $Z_b(v)$이므로 $Z_b(v) = -i\langle Tv, v \rangle$이다. $d = u(t + h) - u(t)$이면
$$
\begin{aligned}
&Z_b(u(t + h)) - Z_b(u(t)) \\
&\ = i\langle d, Tu(t + h) \rangle - i\langle Tu(t), d \rangle
\end{aligned}
$$
이고, $h$로 나누어 극한을 보내면
$$
\begin{aligned}
\frac{d}{dt}Z_b(u) &= i\langle u', Tu \rangle - i\,\overline{\langle u', Tu \rangle} \\
&= -2\operatorname{Im}\langle u', Tu \rangle \\
&= 2\operatorname{Re}\langle B, Tu \rangle
\end{aligned}
$$
이다. 이제 모든 $v \in \mathbf{H}^s$에서 $2\operatorname{Re}\langle -\frac12\operatorname{lap}v + \mathsf{N}(v), Tv \rangle = R_b(v)$임을 보이면 $(B)$가 된다. 두 쪽은 $\mathbf{H}^s$에서 연속이므로($s \ge 2$) $v = J\varphi$, $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면 충분하다. 적분은 모두 $\mathbb{R}^n$ 위의 것이다. 부분적분하면
$$
\begin{aligned}
&-\operatorname{Re}\int\operatorname{lap}\varphi\;\overline{T\varphi} \\
&\ = \sum_{j,k}2\operatorname{Re}\int(\partial_kb_j)\partial_k\varphi\,\overline{\partial_j\varphi} \\
&\quad + \int\sum_jb_j\partial_j\Bigl(\sum_k|\partial_k\varphi|^2\Bigr) \\
&\quad + \int(\operatorname{div}b)\sum_k|\partial_k\varphi|^2 \\
&\quad + \frac12\int\sum_k(\partial_k\operatorname{div}b)\,\partial_k|\varphi|^2
\end{aligned}
$$
이다. 둘째와 셋째 항은 더하면 $0$이고 넷째 항은 $-\frac12\int(\operatorname{lap}\operatorname{div}b)|\varphi|^2$이다. 또
$$
\begin{aligned}
&2\kappa\operatorname{Re}\int|\varphi|^{2\sigma}\varphi\;\overline{T\varphi} \\
&\ = 2\kappa\int\Bigl(\frac{1}{\sigma + 1}\sum_jb_j\partial_j|\varphi|^{2\sigma+2} \\
&\qquad + (\operatorname{div}b)|\varphi|^{2\sigma+2}\Bigr) \\
&\ = \frac{2\kappa\sigma}{\sigma + 1}\int(\operatorname{div}b)|\varphi|^{2\sigma+2}
\end{aligned}
$$
이다. 둘을 더하면 $R_b(J\varphi)$이다.

(나) *일반적인 경우.* $t$를 고정하고 $0 < \delta \le 1$이라 하자. 존재 항목의 (3), (4)에 의해, $C_c^\infty$의 함수가 주는 처음값을 $u_0$에 충분히 가깝게 고르면 그 최대 해 $v$는 $[0, t]$에서 $\mathbf{H}^{s'}$-해($s' = \max(s, 2)$)이고 거기서 $\lVert v(\tau) - u(\tau) \rVert_s \le \delta$이다. $(A)$와 $(B)$는 $v$에서 성립한다. 두 식에 나오는 $\langle gz, z \rangle$, $\langle \mathsf{D}_jz, (\partial_jg)z \rangle$, $Z_b(z)$, $R_b(z)$는 $s \ge 1$이므로 $z \in \mathbf{H}^s$의 함수로서 유계집합에서 립시츠이다. 따라서 $v$를 $u$로 바꿀 때 두 식의 두 쪽은 저마다 $\delta$의 상수배 이하로 변하고, 그 상수는 $\delta$와 상관없다. $\delta$가 임의이므로 $u$에서도 $(A)$와 $(B)$가 성립한다.

**2단계. (1)의 첫 부분.** $\varepsilon > 0$에 대하여 $\chi_\varepsilon(x) = e^{-\varepsilon\lVert x \rVert^2}$, $g_\varepsilon = \lVert x \rVert^2\chi_\varepsilon^2$으로 둔다. $y = \varepsilon\lVert x \rVert^2$으로 쓰면 $\partial_jg_\varepsilon = 2x_j(1 - 2y)e^{-2y}$이고, $y \ge 0$에서 $|1 - 2y| \le e^y$이므로
$$
\Bigl(\sum_j|\partial_jg_\varepsilon|^2\Bigr)^{1/2} \le 2\lVert x \rVert\chi_\varepsilon = 2\sqrt{g_\varepsilon}
$$
이다. $G_\varepsilon(t) = \langle g_\varepsilon u(t), u(t) \rangle$로 두면 $(A)$와 코시–슈바르츠 부등식에 의해 $G_\varepsilon$은 C¹이고 $|G_\varepsilon'| \le 2\lVert \mathsf{D}u \rVert G_\varepsilon^{1/2}$이다. $\eta > 0$이면 $(G_\varepsilon + \eta)^{1/2}$의 도함수의 절댓값은 $\lVert \mathsf{D}u \rVert$ 이하이다. 적분하고 $\eta \to 0$으로 보내면 $0 \le t_1, t_2 < T_+$에서
$$
\begin{aligned}
&|G_\varepsilon(t_1)^{1/2} - G_\varepsilon(t_2)^{1/2}| \\
&\quad \le \Bigl|\int_{t_1}^{t_2}\lVert \mathsf{D}u \rVert\,d\tau\Bigr|
\end{aligned}
\quad (C)
$$
이다. $G_\varepsilon(0) \le \lVert\,\lVert x \rVert u_0\,\rVert^2$이므로 $G_\varepsilon(t)$는 $\varepsilon$에 대하여 유계이다. 반지름이 $m$인 공 $V_m$에서 $\lVert x \rVert^2 \le e^{2\varepsilon m^2}g_\varepsilon$이므로, $\varepsilon \to 0$으로 보내면 $\lVert x \rVert u(t)$를 $V_m$으로 제한한 것의 노름이 $m$과 상관없는 수로 눌린다. 그래서 $\lVert x \rVert u(t)$는 $\mathbf{L}^2$에 있다([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (1)의 (ii)). $G_\varepsilon(t) = \lVert \chi_\varepsilon\lVert x \rVert u(t) \rVert^2$은 $\varepsilon \to 0$일 때 $G(t)$로 수렴하므로(같은 항목의 (5)) $(C)$는 $G$에서도 성립하고, $t_2 = 0$으로 두면 (1)의 부등식이다.

**3단계. 연속성.** $(C)$의 극한에 의해 $G$는 연속이다. 같은 항목의 (2)의 (iv)에 의해 $G(t) = \sum_j\lVert x_ju(t) \rVert^2$이다. $\varphi \in C_c(\mathbb{R}^n; \mathbb{C})$이면 $\langle x_ju(t), J\varphi \rangle = \langle u(t), J(x_j\varphi) \rangle$는 $t$에 대하여 연속이다. $x_ju(t)$의 노름은 $t$가 유계인 구간에 있을 때 유계이고 $J\varphi$들은 조밀하므로, 모든 $w \in \mathbf{L}^2$에서 $\langle x_ju(t), w \rangle$가 연속이다. 따라서 $t \to t_0$일 때
$$
\begin{aligned}
&\sum_j\lVert x_ju(t) - x_ju(t_0) \rVert^2 \\
&\ = G(t) + G(t_0) \\
&\quad - 2\sum_j\operatorname{Re}\langle x_ju(t), x_ju(t_0) \rangle \to 0
\end{aligned}
$$
이다.

**4단계. $\varepsilon \to 0$.** 다음을 쓴다. ($\star$) $m_\varepsilon : \mathbb{R}^n \to \mathbb{R}$가 연속이고 $|m_\varepsilon| \le C$이며 콤팩트 집합마다 고르게 $m_0$으로 수렴하고 $w : [0, t] \to \mathbf{L}^2$가 연속이면, $m_\varepsilon w(\tau)$는 $m_0w(\tau)$로 $\tau \in [0, t]$에 대하여 고르게 수렴한다. $\tau$마다 수렴한다는 것은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (5)이다. $\delta > 0$이 주어지면 $[0, t]$를 $w$의 값이 $\delta$보다 적게 변하는 유한 개의 구간으로 나누고 구간마다 점 하나에서 수렴을 쓰면, 나머지 점에서의 차는 그 점에서의 차에 $2C\delta$를 더한 것 이하이다.

*(2).* $(A)$를 $g_\varepsilon$에 쓰면 $(\partial_jg_\varepsilon)u = 2(1 - 2\varepsilon\lVert x \rVert^2)\chi_\varepsilon^2\cdot x_ju$이다. 3단계와 ($\star$)에 의해 이것은 $2x_ju$로 고르게 수렴하므로 적분과 극한을 바꿀 수 있고([[uniform-convergence-and-integral|고른 수렴과 적분]])
$$
\begin{aligned}
&G(t) - G(0) \\
&\ = \int_0^t2\sum_j\operatorname{Im}\langle \mathsf{D}_ju, x_ju \rangle\,d\tau
\end{aligned}
$$
이다. 피적분함수가 연속이므로 (2)이다.

*무게중심.* $(A)$를 $g = x_j\chi_\varepsilon$에 쓴다. $\partial_kg = \delta_{jk}\chi_\varepsilon - 2\varepsilon x_jx_k\chi_\varepsilon$이고 $2\varepsilon|x_jx_k|\chi_\varepsilon \le 2ye^{-y} \le 1$이므로 ($\star$)에 의해 극한은 $\langle x_ju(t), u(t) \rangle - \langle x_ju_0, u_0 \rangle = \int_0^t\operatorname{Im}\langle \mathsf{D}_ju, u \rangle\,d\tau$이다. $\operatorname{Im}\langle \mathsf{D}_ju, u \rangle = \mathsf{P}_j(u)$는 상수이므로 (1)이 끝난다.

*(3).* $(B)$를 $b_j = x_j\chi_\varepsilon$에 쓴다. $Z_b(u(t))$는 $G'(t)$로 수렴한다. $\partial_kb_j$는 위에서 본 것처럼 유계인 채로 $\delta_{jk}$로 수렴하므로, $w = \mathsf{D}_ku$에 ($\star$)를 쓰면 $R_b$의 첫 항은 $2\lVert \mathsf{D}u \rVert^2$으로 고르게 수렴한다. $\operatorname{div}b = (n - 2y)e^{-y}$는 유계인 채로 $n$으로 수렴하므로 셋째 항은 $\frac{2\kappa n\sigma}{\sigma+1}\int|f_u|^{2\sigma+2}$으로 고르게 수렴한다($w = J(|f_u|^{2\sigma}f_u)$에 쓰고 $u$와 짝짓는다). $y = \varepsilon\lVert x \rVert^2$의 함수 $h(y)$에 대하여 $\operatorname{lap}h = 4\varepsilon yh'' + 2n\varepsilon h'$이므로 $|\operatorname{lap}\operatorname{div}b|$는 $\varepsilon$의 상수배 이하이고 둘째 항은 $0$으로 간다. 따라서
$$
\begin{aligned}
&G'(t) - G'(0) = \int_0^t\Bigl(2\lVert \mathsf{D}u \rVert^2 \\
&\quad + \frac{2\kappa n\sigma}{\sigma + 1}\int|f_u|^{2\sigma+2}\Bigr)d\tau
\end{aligned}
$$
이고 피적분함수는 연속이다. $4\mathcal{E}(u) = 2\lVert \mathsf{D}u \rVert^2 + \frac{4\kappa}{\sigma+1}\int|f_u|^{2\sigma+2}$을 빼면 둘째 꼴이 나오고, 에너지는 보존된다.

**(4)와 (5).** $\kappa(n\sigma - 2) \le 0$이므로 $G'' \le 4\mathcal{E}(u_0)$이고, 두 번 적분하면 $0 \le t < T_+$에서
$$
\begin{aligned}
&G(t) \le p(t), \\
&p(t) = G(0) + G'(0)t + 2\mathcal{E}(u_0)t^2
\end{aligned}
$$
이다. $\lVert u(t) \rVert = \lVert u_0 \rVert > 0$이고, $\lVert x \rVert u(t) = 0$이면 $u(t) = 0$이므로(같은 곱셈 항목의 (7)) $G(t) > 0$이다. 세 경우마다 $p$는 양의 근을 갖는다. (i)에서는 $p(0) > 0$이고 $p(t) \to -\infty$이며, (ii)에서는 기울기가 음수인 일차함수이고, (iii)에서는 판별식 $G'(0)^2 - 8\mathcal{E}(u_0)G(0)$이 양수이고 두 근의 합과 곱이 양수이다. 가장 작은 양의 근을 $t_*$라 하자. $T_+ > t_*$이면 $0 < G(t_*) \le p(t_*) = 0$이 되어 모순이다. 그러므로 $T_+ \le t_*$이다.

**(6).** $\mathcal{E}(cz) = \frac{c^2}{2}\lVert \mathsf{D}z \rVert^2 - \frac{|\kappa|c^{2\sigma+2}}{\sigma+1}\int|f_z|^{2\sigma+2}$이고 $z \ne 0$이므로 적분은 양수이다.

**(7).** 존재 항목의 (4)에 의해 $u$는 최대 $\mathbf{H}^1$-해이고, 그 (2)에 의해 $\lVert u(t) \rVert^2 + \lVert \mathsf{D}u(t) \rVert^2 = \lVert u(t) \rVert_1^2 \to \infty$이다. $\lVert u(t) \rVert$는 일정하다.
:::

## 예시와 반례

:::example[가우스 함수에서 시작하는 폭발]
$n = 1$, $\sigma = 2$, $\kappa = -1$이고 $u_0$의 함수가 $ce^{-x^2/2}$, $c^2 = \frac32$이라 합시다. $G(0) = \frac{c^2\sqrt\pi}{2} \approx 1.329$, $G'(0) = 0$이고
$$
\begin{aligned}
\mathcal{E}(u_0) &= \frac{c^2\sqrt\pi}{4} - \frac{c^6}{3}\sqrt{\frac\pi3} \\
&\approx -0.4866
\end{aligned}
$$
입니다. (5)에 의해 $T_+ \le \sqrt{G(0)/(2|\mathcal{E}(u_0)|)} \approx 1.169$입니다. 방정식을 수치로 풀어 보면 $|u|$의 최댓값은 $t = 0.5$에서 약 $1.85$, $t = 0.6$에서 약 $2.46$이고 $t = 0.66$쯤에 $7$을 넘습니다. 이때 $G$는 아직 $0.9$가 넘습니다. 질량의 일부만 가운데로 모여 폭발하고 나머지는 밖에 남기 때문입니다.
:::

:::example[양의 에너지로도 폭발한다]
위의 처음값에 $e^{-i\beta x^2/2}$($\beta > 0$)을 곱해 봅시다. 안쪽으로 움직이게 미는 위상입니다. $|u_0|$은 그대로이고 $G'(0) = -2\beta G(0)$, $\mathcal{E} = \mathcal{E}_0 + \frac12\beta^2G(0)$이 됩니다($\mathcal{E}_0$은 $\beta = 0$일 때의 에너지). $\beta = 2$이면 에너지가 약 $2.17$로 양수입니다. 그런데 $G'(0)^2 - 8\mathcal{E}G(0) = -8\mathcal{E}_0G(0) > 0$이므로 (4)의 (iii)이 성립하고, (5)의 근은 약 $0.350$입니다. 밀어 주니 더 일찍 폭발합니다.

같은 식은 이 위상의 한계도 보여 줍니다. $\mathcal{E}_0 \ge 0$이면 $\beta$를 아무리 키워도 (iii)이 성립하지 않습니다.
:::

:::counterexample[거듭제곱이 작으면 음의 에너지로도 폭발하지 않는다]
$n = 1$, $\sigma = 1$, $\kappa = -1$이면 $n\sigma = 1 < 2$입니다. 함수가 $\operatorname{sech}x\,e^{it/2}$인 해의 에너지는 $-\frac13$이지만 모든 시각에 있습니다([[solitons-of-the-nonlinear-schrodinger-equation|비선형 슈뢰딩거 방정식의 솔리톤]]의 (2)). $n\sigma < 2$이면 (3)의 마지막 항이 양수여서 음의 에너지를 상쇄할 수 있습니다. 이 해에서는 정확히 상쇄하여 $G'' = 0$입니다.
:::

:::counterexample[에너지가 양수이면 폭발하지 않는다고 말할 수 없다]
(4)는 충분조건일 뿐입니다. 위의 $\beta = 2$인 처음값이 양의 에너지로 폭발합니다. 거꾸로 에너지가 양수이고 질량이 작으면 [[global-solutions-of-the-nonlinear-schrodinger-equation|모든 시각의 해]]의 (1)에 의해 폭발하지 않습니다. 에너지의 부호 하나로는 양수인 쪽을 판정할 수 없습니다.
:::

## 확인 질문

:::check[$n\sigma = 2$이고 $T_\pm = \pm\infty$이며 $\mathcal{E}(u_0) > 0$인 해에서 $|t| \to \infty$일 때 $G(t)$는 어떻게 되는가?]
$G(t) = G(0) + G'(0)t + 2\mathcal{E}(u_0)t^2$이므로 $t^2$에 비례하여 커집니다. 제곱평균으로 잰 거리 $\sqrt{G(t)}$가 $|t|$에 비례하여 커지므로, 자유로운 파동묶음처럼 퍼집니다.
:::

:::check[무게중심이 폭발을 막을 수 있는가? 운동량이 큰 처음값 $e^{iqx}u_0$을 생각해 보라.]
막지 못합니다. 갈릴레이 변환으로 얻는 해는 원래 해를 옮기고 위상을 곱한 것이므로 끝 시각이 같습니다. 다만 $u_0$의 운동량이 $0$이면 에너지가 $\frac12q^2\lVert u_0 \rVert^2$만큼 커지므로 (4)의 (i)을 곧바로 쓸 수 없게 됩니다. 운동량이 $0$이 되게 바꾸어 놓고 에너지를 보는 편이 좋습니다.
:::
