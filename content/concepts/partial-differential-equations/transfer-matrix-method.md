---
title: 전달행렬의 방법
title_en: The Transfer Matrix Method
aliases: [전달행렬, 겹친 장벽의 투과, 공명 투과, 주기적인 장벽, transfer matrix, resonant transmission, double barrier, finite periodic potential]
kind: theorem
field: partial-differential-equations
msc: ["81U05", "34L25", "81Q05"]
level: grad
summary: 퍼텐셜을 토막으로 나누어 토막마다 2×2 행렬을 만들고 차례로 곱해 투과 진폭과 반사 진폭을 읽는 방법이다. 같은 장벽 둘이 어떤 에너지에서 파동을 모두 통과시키는 공명 투과와, 장벽 N 개를 늘어놓았을 때의 투과 계수의 공식을 얻고, 일반 퍼텐셜을 계단으로 어림해도 된다는 것을 증명한다.
requires: [scattering-by-a-one-dimensional-potential, piecewise-c1-function, gronwall-inequality, determinant, trigonometric-addition-formulas, hyperbolic-cosine-and-sine, continuous-on-closed-interval-is-uniformly-continuous]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[32.4] (pp.163–164), 식 (32.35)–(32.41)과 [44.1] (p.215), 식 (44.1)–(44.4)"
    checked: original
    note: "[32.4]는 한 점에 모인 퍼텐셜의 전달행렬을 적고, 행렬의 블록에서 투과 진폭과 반사 진폭을 꺼낸다. 출처는 통로가 여럿인 경우를 블록 행렬로 다루고, 이 항목은 통로가 하나인 경우만 다룬다. [44.1]은 같은 장벽 둘의 투과 계수를 오가는 길의 진폭을 모두 더한 기하급수로 구하며, 결과 (44.4)는 (3)의 식과 같은 꼴이다. 출처의 위상은 사인으로, 이 항목의 위상은 코사인으로 들어간다. 이 항목의 (3)은 행렬을 곱하여 증명한다. (2), (4)–(6)의 진술의 꼴과 증명은 이 사이트에서 썼다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "2장, Rectangular barrier (pp.29–31), 식 (33)–(46)"
    checked: original
    note: "장벽 하나에서 세 구역의 계수를 이음매의 조건으로 연결하는 계산이다. (2)의 (iii)에서 토막 하나의 행렬을 구하는 것에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k > 0$, $E = \frac{k^2}{2}$이다. $V : \mathbb{R} \to \mathbb{R}$는 모든 유계 닫힌구간에서 [[piecewise-c1-function|조각마다 연속]]이고 어떤 구간 $[b_1, b_2]$ 밖에서 $0$이다. $-\frac12\psi'' + V\psi = E\psi$의 [[scattering-by-a-one-dimensional-potential|해]]는
$$
\begin{aligned}
\psi(x) &= a_-e^{ikx} + b_-e^{-ikx} &&(x \le b_1), \\
\psi(x) &= a_+e^{ikx} + b_+e^{-ikx} &&(x \ge b_2)
\end{aligned}
$$
꼴이다. $(a_-, b_-)$를 $(a_+, b_+)$로 보내는 $2 \times 2$ 복소 행렬을 $V$의 **전달행렬**(transfer matrix)이라 하고 $M_V$로 쓴다. $\mathsf{t}$, $\mathsf{r}$, $T$, $R$는 왼쪽에서 보낸 파동의 투과 진폭, 반사 진폭, 투과 계수, 반사 계수이다.

**전달행렬의 방법**은 다음 절차이다.

- **쓸 수 있는 때.** 1차원이고, 퍼텐셜이 답을 아는 토막으로 나뉘거나 계단으로 잘 어림될 때. 같은 토막이 되풀이될 때 특히 좋다.
- **첫째 단계.** 퍼텐셜을 토막으로 나누고, 토막마다 그 토막만 남긴 퍼텐셜의 전달행렬을 적는다((2)의 (iii)).
- **둘째 단계.** 오른쪽에 있는 토막의 행렬이 왼쪽에 오도록 차례로 곱한다((2)의 (i)).
- **셋째 단계.** 곱한 행렬의 성분에서 $\mathsf{t} = 1/\overline{\alpha}$, $\mathsf{r} = -\overline{\beta}/\overline{\alpha}$를 읽는다((1)).
- **안 되는 때.** $E = 0$이면 $e^{ikx}$와 $e^{-ikx}$가 같은 함수여서 행렬을 정할 수 없다. 두꺼운 장벽이 있으면 성분이 $e^{k'a}$의 크기로 커져 유한한 자릿수의 계산에서 작은 쪽을 잃는다.

다음이 성립한다.

1. (**행렬의 모양과 읽는 법**) 복소수 $\alpha$, $\beta$가 있어
   $$
   \begin{aligned}
   &M_V = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix}, \\
   &|\alpha|^2 - |\beta|^2 = 1
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   \mathsf{t} &= \frac{1}{\overline{\alpha}}, & \mathsf{r} &= -\frac{\overline{\beta}}{\overline{\alpha}}, \\
   T &= \frac{1}{|\alpha|^2}, & \frac RT &= |\beta|^2
   \end{aligned}
   $$
   이다.
2. (**곱하기**)
   - (i) $V_1$이 $x > c$에서 $0$이고 $V_2$가 $x < c$에서 $0$이면 $M_{V_1 + V_2} = M_{V_2}M_{V_1}$이다.
   - (ii) $d$가 실수이고 $V_d(x) = V(x - d)$이면 $M_{V_d}$의 첫 행은 $(\alpha, \beta e^{-2ikd})$이다. 따라서 $T$와 $R$는 옮겨도 같다.
   - (iii) (네모 토막) $0 < x < \ell$에서 $v$이고 그 밖에서 $0$인 퍼텐셜에서, $\lambda = 2(v - E)$이고 $y'' = \lambda y$의 해 $C$, $S$가 $C(0) = 1$, $C'(0) = 0$, $S(0) = 0$, $S'(0) = 1$이면
     $$
     \begin{aligned}
     \alpha &= e^{-ik\ell}\Bigl(C(\ell) \\
     &\qquad + \frac i2\Bigl(k - \frac{\lambda}{k}\Bigr)S(\ell)\Bigr), \\
     \beta &= -\frac{iv}{k}e^{-ik\ell}S(\ell)
     \end{aligned}
     $$
     이다.
3. (**공명 투과**) $V$가 구간 $[0, d]$ 밖에서 $0$이고 $W(x) = V(x) + V(x - d)$라 하자. $\alpha e^{ikd}$의 편각을 $\varphi$라 하면 $W$의 투과 계수는
   $$
   T_2 = \frac{1}{1 + \dfrac{4R}{T^2}(\cos\varphi)^2}
   $$
   이다. 따라서 $T$가 아무리 작아도 $\cos\varphi = 0$인 $k$에서는 $T_2 = 1$이다.
4. (**같은 토막 $N$개**) $V$가 $[0, d]$ 밖에서 $0$이고 $W_N(x) = \sum_{j=0}^{N-1}V(x - jd)$라 하자. $\tau = \operatorname{Re}(\alpha e^{ikd})$로 두고 $u_0 = 0$, $u_1 = 1$, $u_{j+1} = 2\tau u_j - u_{j-1}$로 수열을 정하면 $W_N$의 투과 계수는
   $$
   T_N = \frac{1}{1 + \dfrac RT\,u_N^2}
   $$
   이다. $|\tau| < 1$이고 $\tau = \cos\theta$, $0 < \theta < \pi$이면 $u_N = \dfrac{\sin(N\theta)}{\sin\theta}$이고, $|\tau| = 1$이면 $|u_N| = N$이며, $|\tau| > 1$이고 $|\tau| = \cosh\eta$, $\eta > 0$이면 $|u_N| = \dfrac{\sinh(N\eta)}{\sinh\eta}$이다.
5. (통과하는 띠와 막히는 틈) $|\tau| > 1$이면 $R > 0$이고
   $$
   T_N \le \frac TR\,e^{-2(N-1)\eta}
   $$
   이다. $|\tau| < 1$이면 모든 $N$에서
   $$
   T_N \ge \frac{1}{1 + \dfrac{R}{T(1 - \tau^2)}}
   $$
   이다.
6. (**계단으로 어림하기**) $[b_1, b_2]$ 밖에서 $0$이고 $[b_1, b_2]$에서 유한 개의 값만 계단 꼴로 갖는 함수 $V_m$들이 있어 $\delta_m = \sup|V_m - V| \to 0$이라 하자. $k$, $b_1$, $b_2$, $V$로 정해지는 수 $B$가 있어, $\delta_m \le 1$이면 $M_{V_m}$과 $M_V$의 대응하는 성분의 차의 크기는 모두 $B\delta_m$ 이하이다. 따라서 $V_m$의 투과 진폭과 반사 진폭은 $V$의 것으로 수렴한다. 이런 $V_m$은 $V$마다 있다.
:::

:::english
Let $k > 0$, $E = k^2/2$, and let $V$ be piecewise continuous and zero outside $[b_1, b_2]$. A solution equals $a_-e^{ikx} + b_-e^{-ikx}$ for $x \le b_1$ and $a_+e^{ikx} + b_+e^{-ikx}$ for $x \ge b_2$; the $2 \times 2$ matrix $M_V$ taking $(a_-, b_-)$ to $(a_+, b_+)$ is the **transfer matrix**. The **transfer matrix method** cuts the potential into pieces, writes the matrix of each piece, multiplies them with the rightmost piece on the left, and reads $\mathsf{t}$ and $\mathsf{r}$ from the product. It fails at $E = 0$, and thick barriers make the entries so large that finite-precision arithmetic loses the small part.

1. $M_V = \begin{pmatrix} \alpha & \beta \\ \overline{\beta} & \overline{\alpha} \end{pmatrix}$ with $|\alpha|^2 - |\beta|^2 = 1$, and $\mathsf{t} = 1/\overline{\alpha}$, $\mathsf{r} = -\overline{\beta}/\overline{\alpha}$, $T = 1/|\alpha|^2$, $R/T = |\beta|^2$.
2. (i) If $V_1 = 0$ for $x > c$ and $V_2 = 0$ for $x < c$, then $M_{V_1 + V_2} = M_{V_2}M_{V_1}$. (ii) Shifting the potential by $d$ replaces $\beta$ by $\beta e^{-2ikd}$ and keeps $\alpha$. (iii) For the potential equal to $v$ on $(0, \ell)$ and $0$ elsewhere, with $\lambda = 2(v - E)$ and the solutions $C$, $S$ of $y'' = \lambda y$ with data $(1, 0)$, $(0, 1)$ at $0$: $\alpha = e^{-ik\ell}\bigl(C(\ell) + \frac i2(k - \frac\lambda k)S(\ell)\bigr)$ and $\beta = -\frac{iv}{k}e^{-ik\ell}S(\ell)$.
3. (**Resonant transmission**) If $V = 0$ outside $[0, d]$ and $\varphi$ is the argument of $\alpha e^{ikd}$, the potential $V(x) + V(x - d)$ has transmission coefficient $T_2 = \bigl(1 + \frac{4R}{T^2}(\cos\varphi)^2\bigr)^{-1}$; it is $1$ when $\cos\varphi = 0$, however small $T$ is.
4. (**$N$ equal cells**) With $\tau = \operatorname{Re}(\alpha e^{ikd})$, $u_0 = 0$, $u_1 = 1$, $u_{j+1} = 2\tau u_j - u_{j-1}$, the potential $\sum_{j=0}^{N-1}V(x - jd)$ has $T_N = \bigl(1 + \frac RT u_N^2\bigr)^{-1}$. Here $u_N = \frac{\sin(N\theta)}{\sin\theta}$ if $\tau = \cos\theta$ with $0 < \theta < \pi$; $|u_N| = N$ if $|\tau| = 1$; and $|u_N| = \frac{\sinh(N\eta)}{\sinh\eta}$ if $|\tau| = \cosh\eta$ with $\eta > 0$.
5. If $|\tau| > 1$, then $R > 0$ and $T_N \le \frac TR e^{-2(N-1)\eta}$. If $|\tau| < 1$, then $T_N \ge \bigl(1 + \frac{R}{T(1 - \tau^2)}\bigr)^{-1}$ for all $N$.
6. If step functions $V_m$, zero outside $[b_1, b_2]$, satisfy $\delta_m = \sup|V_m - V| \to 0$, then for $\delta_m \le 1$ the entries of $M_{V_m}$ and $M_V$ differ by at most $B\delta_m$, where $B$ depends only on $k$, $b_1$, $b_2$, $V$. Hence the amplitudes converge. Such $V_m$ exist for every $V$.
:::

## 직관

긴 복도에 반투명한 문이 여럿 있다고 합시다. 문마다 일부는 지나가고 일부는 되돌아오며, 되돌아온 것은 앞의 문에서 다시 되돌아옵니다. 왔다 갔다 하는 것을 하나하나 더하려면 끝이 없습니다. 전달행렬은 이것을 세지 않습니다. 문의 왼쪽에서 오른쪽으로 가는 몫과 왼쪽으로 가는 몫을 두 수로 적고, 문을 하나 지날 때마다 그 두 수가 어떻게 바뀌는지만 적습니다. 그러면 문이 몇 개이든 행렬을 그만큼 곱하면 됩니다.

문 둘이 똑같으면 놀라운 일이 생깁니다. 문 하나가 백에 둘만 통과시켜도, 문 사이의 거리가 파장과 맞으면 둘을 함께 세웠을 때 모두 통과합니다. 문 사이에 갇힌 파동이 쌓여, 첫째 문에서 바로 되돌아간 파동을 정확히 지울 만큼 커지기 때문입니다.

문이 아주 많으면 에너지가 두 종류로 갈립니다. 어떤 에너지의 파동은 문이 천 개여도 지나가고, 어떤 에너지의 파동은 문을 하나 더할 때마다 일정한 비율로 막힙니다. 어느 쪽인지는 수 하나 $\tau$가 정합니다.

## 증명

:::idea
행렬의 모양은 두 가지에서 나온다. 해의 켤레가 다시 해라는 것이 성분의 모양을, 흐름이 보존된다는 것이 $|\alpha|^2 - |\beta|^2 = 1$을 준다. 같은 토막이 되풀이되면 행렬식이 $1$인 $2 \times 2$ 행렬의 거듭제곱을 구하는 문제가 된다.
:::

:::hint
행렬식이 $1$인 $2 \times 2$ 행렬 $P$는 $P^2 = (\operatorname{tr}P)P - I$를 만족한다.
:::

:::hint
(4)에서 $D = \begin{pmatrix} e^{-ikd} & 0 \\ 0 & e^{ikd} \end{pmatrix}$라 하면 $d$만큼 옮긴 퍼텐셜의 행렬은 $DM_VD^{-1}$이다.
:::

:::proof
해는 어느 한 점에서의 $(\psi, \psi')$으로 정해지고([[scattering-by-a-one-dimensional-potential|1차원 퍼텐셜의 투과와 반사]]의 (1)), $x \le b_1$에서 $(a_-, b_-)$를 마음대로 줄 수 있으므로 $M_V$는 정해진 가역행렬이다. 퍼텐셜이 $0$인 곳에서 $[b_1, b_2]$를 더 크게 잡아도 $M_V$는 같다.

**1의 증명.** $(a_-, b_-) = (1, 0)$인 해의 오른쪽 계수를 $(\alpha, \gamma)$라 하자. 그 해의 켤레는 $(a_-, b_-) = (0, 1)$인 해이고 오른쪽 계수가 $(\overline{\gamma}, \overline{\alpha})$이다. $\beta = \overline{\gamma}$로 쓰면 $M_V$는 적은 모양이다. 첫째 해의 흐름은 왼쪽에서 $k$, 오른쪽에서 $k(|\alpha|^2 - |\gamma|^2)$이므로 $|\alpha|^2 - |\beta|^2 = 1$이다. 왼쪽에서 보낸 파동의 해는 $(1, \mathsf{r})$를 $(\mathsf{t}, 0)$으로 보내므로
$$
\begin{aligned}
\overline{\beta} + \overline{\alpha}\mathsf{r} &= 0, \\
\alpha + \beta\mathsf{r} &= \mathsf{t}
\end{aligned}
$$
이다. 첫 식에서 $\mathsf{r} = -\overline{\beta}/\overline{\alpha}$이고, 둘째 식에서 $\mathsf{t} = (|\alpha|^2 - |\beta|^2)/\overline{\alpha} = 1/\overline{\alpha}$이다. 양쪽 끝의 퍼텐셜이 같으므로 $T = |\mathsf{t}|^2$이다.

**2의 증명.** (i) 유한 개의 점에서 퍼텐셜의 값을 바꾸어도 해는 같다. 1차원 퍼텐셜의 투과와 반사의 (1)의 증명에서 해는 닫힌 조각마다 열린 조각의 $V$를 연속으로 늘인 함수의 방정식으로 정해지고, 그 함수는 나누는 점에서의 $V$의 값에 따르지 않기 때문이다. 그러므로 $c$에서의 $V_1$, $V_2$의 값은 상관없다. $V_1 + V_2$의 해 $\psi$에 대하여, $x \le c$에서 $\psi$와 같은 $V_1$의 해 $\psi_1$이 있다. $c$의 둘레에서 $V_1$의 오른쪽 계수는 $c$에서의 $(\psi, \psi')$을 $e^{ikx}$, $e^{-ikx}$로 나타낸 계수이고, 이것은 $x \ge c$에서 $\psi$와 같은 $V_2$의 해의 왼쪽 계수이다. 따라서 두 행렬을 이어서 곱하면 된다.

(ii) $\psi$가 $V$의 해이면 $\psi(x - d)$는 $V_d$의 해이고, $(a_\pm, b_\pm)$는 $(a_\pm e^{-ikd}, b_\pm e^{ikd})$로 바뀐다. 따라서
$$
D = \begin{pmatrix} e^{-ikd} & 0 \\ 0 & e^{ikd} \end{pmatrix}
$$
로 두면 $M_{V_d} = DM_VD^{-1}$이고, 그 첫 행은 $(\alpha, \beta e^{-2ikd})$이다.

(iii) 해는 $0 \le x \le \ell$에서 $\psi(0)C(x) + \psi'(0)S(x)$이고 $C' = \lambda S$, $S' = C$이다. 오른쪽 계수 $a_+$는 $a_+e^{ik\ell} = \frac12\bigl(\psi(\ell) + \frac{\psi'(\ell)}{ik}\bigr)$이다. $(a_-, b_-) = (1, 0)$이면 $\psi(0) = 1$, $\psi'(0) = ik$이므로
$$
\begin{aligned}
&\alpha e^{ik\ell} \\
&\ = \frac12\Bigl(C + ikS + \frac{\lambda S}{ik} + C\Bigr) \\
&\ = C + \frac i2\Bigl(k - \frac\lambda k\Bigr)S
\end{aligned}
$$
이다($C$, $S$는 $\ell$에서의 값). $(0, 1)$이면 $\psi(0) = 1$, $\psi'(0) = -ik$이므로
$$
\begin{aligned}
&\beta e^{ik\ell} \\
&\ = \frac12\Bigl(C - ikS + \frac{\lambda S}{ik} - C\Bigr) \\
&\ = -\frac i2\Bigl(k + \frac\lambda k\Bigr)S
\end{aligned}
$$
이다. $\lambda + k^2 = 2v$이므로 적은 식이 된다.

**4의 증명.** $D$는 (2)의 (ii)의 증명에서 정한 행렬이다. (2)에 의해 $W_N$의 전달행렬은
$$
\begin{aligned}
&D^{N-1}M_VD^{-(N-1)}\cdots DM_VD^{-1}M_V \\
&\quad = D^NP^N, \quad P = D^{-1}M_V
\end{aligned}
$$
이다. $P$의 첫 행은 $(\alpha e^{ikd}, \beta e^{ikd})$, 둘째 행은 $(\overline{\beta}e^{-ikd}, \overline{\alpha}e^{-ikd})$이므로 [[determinant|행렬식]]은 $|\alpha|^2 - |\beta|^2 = 1$이고 대각합은 $2\tau$이다. 성분을 곱해 보면 $P^2 = 2\tau P - I$이고, 귀납법으로
$$
P^j = u_jP - u_{j-1}I \quad (j \ge 1)
$$
이다. 실제로 $P^{j+1} = u_j(2\tau P - I) - u_{j-1}P = u_{j+1}P - u_jI$이다. 따라서 $W_N$의 행렬의 $(1, 2)$ 성분의 크기는 $|u_N||\beta|$이고, (1)에 의해 $T_N$은 $1/(1 + |\beta|^2u_N^2)$, $|\beta|^2 = R/T$이다.

$|\tau| < 1$일 때 $\frac{\sin(j\theta)}{\sin\theta}$는 $j = 0, 1$에서 $0$, $1$이고, [[trigonometric-addition-formulas|덧셈정리]]의 $\sin((j + 1)\theta) + \sin((j - 1)\theta) = 2\cos\theta\sin(j\theta)$에 의해 같은 점화식을 만족한다. $\tau > 1$일 때는 [[hyperbolic-cosine-and-sine|쌍곡사인]]의 덧셈 공식으로 같은 말을 한다. $\tau = 1$이면 $u_N = N$이다. $\tau$를 $-\tau$로 바꾸면 $u_N$은 $(-1)^{N-1}$배가 되므로 음수인 경우도 나온다.

**3의 증명.** (4)에서 $N = 2$이면 $u_2 = 2\tau$이고 $\tau = |\alpha|\cos\varphi$, $|\alpha|^2 = 1/T$이므로 $\frac RTu_2^2 = \frac{4R}{T^2}(\cos\varphi)^2$이다.

**5의 증명.** $|\tau| \le |\alpha|$이므로 $|\tau| > 1$이면 $|\beta|^2 = |\alpha|^2 - 1 > 0$이고 $R > 0$이다. $\frac{\sinh(N\eta)}{\sinh\eta} = \sum_{j=0}^{N-1}e^{(N-1-2j)\eta} \ge e^{(N-1)\eta}$이므로 $T_N \le \frac{T}{Ru_N^2}$에서 첫 부등식이 나온다. $|\tau| < 1$이면 $u_N^2 \le \frac{1}{(\sin\theta)^2} = \frac{1}{1 - \tau^2}$이다.

**6의 증명.** $V$는 $[b_1, b_2]$의 유한 개의 닫힌 조각마다 연속함수로 늘어나고, 그 연속함수는 [[continuous-on-closed-interval-is-uniformly-continuous|고르게 연속]]이다. 조각을 잘게 나누어 작은 구간마다 그 안의 한 점의 값을 주면 $V_m$이 된다. 나누는 점에서는 $V$의 값을 준다.

$K$를 $|V| \le K$인 수, $L = b_2 - b_1$이라 하자. $b_1$에서 $(\psi, \psi')$이 같은 $V$의 해 $\psi$와 $V_m$의 해 $\psi_m$을 잡고 $w = \psi_m - \psi$라 하면 $b_1 \le x \le b_2$에서
$$
\begin{aligned}
w(x) &= \int_{b_1}^x w', \\
w'(x) &= \int_{b_1}^x \bigl(2(V_m - E)w \\
&\qquad + 2(V_m - V)\psi\bigr)
\end{aligned}
$$
이다. $\delta_m \le 1$이라 하고 $Q = 1 + 2(K + 1) + k^2$, $\lVert \psi \rVert_\infty = \max_{[b_1, b_2]}|\psi|$라 하자. $|w| + |w'|$은 $2\delta_mL\lVert \psi \rVert_\infty + Q\int_{b_1}^x(|w| + |w'|)$ 이하이므로 [[gronwall-inequality|그론월 부등식]]의 (1)에 의해
$$
\begin{aligned}
&|w(b_2)| + |w'(b_2)| \\
&\quad \le 2\delta_mL\lVert \psi \rVert_\infty e^{QL}
\end{aligned}
$$
이다. $(a_-, b_-)$가 $(1, 0)$과 $(0, 1)$인 두 $\psi$는 $V$와 $k$로 정해지고, $a_+$와 $b_+$는 $b_2$에서의 값과 미분계수의 일차결합이며 그 계수의 크기는 $\frac12$과 $\frac{1}{2k}$이다. 따라서 적은 $B$가 있다. 성분이 수렴하고 $\alpha \ne 0$이므로 (1)의 식에서 $\mathsf{t}$와 $\mathsf{r}$도 수렴한다.
:::

## 예시와 반례

:::example[장벽 둘의 공명]
높이 $5$, 폭 $1$인 네모 장벽 둘을 사이를 $1$만큼 띄어 놓읍시다($d = 2$). $E \approx 1.75124$에서 장벽 하나의 투과 계수는 $T \approx 0.0220$이지만 $\tau = 0$이어서 둘을 함께 세우면 $T_2 = 1$입니다. 에너지를 $3$% 낮추면 $T_2 \approx 0.042$로 떨어집니다. 이렇게 좁은 에너지만 골라 통과시키는 성질을 이용해 전자 소자를 만듭니다.
:::

:::example[같은 장벽을 계속 늘어놓기]
앞의 장벽을 간격 $d = 2$로 $N$개 놓읍시다. $E = 1$에서는 $\tau \approx 7.57$이므로 막히는 에너지입니다. $N = 1, 2, 5$에서 $T_N$은 약 $8.9 \times 10^{-3}$, $3.9 \times 10^{-5}$, $3.4 \times 10^{-12}$입니다. $E = 1.9$에서는 $\tau \approx -0.868$이므로 통과하는 에너지이고, $N = 1, 2, 5, 10$에서 약 $0.0256$, $0.0086$, $0.0234$, $0.0081$입니다. 오르내리지만 $0$으로 가지 않습니다.
:::

:::example[굽은 장벽을 계단으로]
$0 \le x \le 1$에서 $V(x) = 2(\sin(\pi x))^2$이고 그 밖에서 $0$인 퍼텐셜을 봅시다. 구간을 $m$등분해 가운데 점의 값을 주면 $E = 1$에서 투과 계수는 $m = 4, 8, 16, 64$일 때 $0.63689$, $0.63355$, $0.63301$, $0.63286$이고 $m = 256$일 때 $0.63285$입니다.
:::

:::counterexample[확률처럼 곱하면 틀린다]
장벽 하나를 지날 확률이 $T$이니 둘을 지날 확률은 $T^2$이라고 계산할 수 없습니다. 첫째 예의 $E \approx 1.75124$에서 $T^2 \approx 0.0005$이지만 실제 값은 $1$입니다. 되돌아온 것이 여러 번 오가는 것까지 확률로 더해도 $\frac{T}{2 - T} \approx 0.011$밖에 되지 않습니다. 더해야 하는 것은 확률이 아니라 진폭입니다.
:::

:::counterexample[행렬의 성분이 큰데 답은 작을 때]
두꺼운 장벽에서 $T = 1/|\alpha|^2$은 큰 수의 역수여서 잘 구해집니다. 그러나 $|\alpha|^2 - |\beta|^2 = 1$을 검산에 쓰면, $|\alpha|$가 $10^{9}$쯤일 때 십진 열여섯 자리의 계산에서 왼쪽은 의미 없는 수가 됩니다. 장벽이 더 이어져 큰 성분끼리 지워져야 하는 공명을 계산할 때도 같은 일이 생깁니다.
:::

## 확인 질문

:::check[공명 투과에서 통과하는 에너지가 정확히 한 점인데 실험으로 볼 수 있습니까?]
(3)의 식은 $k$에 대하여 연속이므로 공명의 둘레에서도 $T_2$는 $1$에 가깝습니다. 편각 $\varphi$가 $k$에 따라 비슷한 빠르기로 변한다면, $\frac{4R}{T^2}$이 클수록, 곧 장벽 하나가 잘 막을수록 그 둘레는 좁습니다.
:::

:::check[전달행렬을 곱하는 순서를 바꾸면 투과 계수가 달라집니까?]
달라질 수 있습니다. 그러나 토막의 순서를 통째로 뒤집고 토막마다 좌우도 뒤집으면 퍼텐셜 전체를 좌우로 바꾼 것이므로, 오른쪽에서 보낸 파동의 투과 계수와 같아 $T$는 바뀌지 않습니다.
:::
