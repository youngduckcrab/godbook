---
title: 크라머르스–바니어 쌍대성
title_en: Kramers–Wannier Duality
aliases: [크라머르스-바니어 쌍대성, 크라머스-와니어 쌍대성, 쌍대 역온도, 자기쌍대 역온도, Kramers-Wannier duality, dual inverse temperature, self-dual point]
kind: theorem
field: statistical-mechanics
msc: ["82B20", "82B26"]
level: undergrad
summary: 평면 격자의 이징 모형에서 역온도 β 의 압력과 쌍대 역온도 β* 의 압력이 간단한 식으로 이어진다. 두 역온도가 같아지는 점은 ½ ln(1+√2) 하나이고, 압력이 미분가능하지 않은 양의 역온도가 꼭 하나라면 그것은 이 점이다.
requires: [ising-pressure, lattice-ising-model, high-temperature-expansion, low-temperature-expansion, even-edge-sets-in-a-box, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, natural-logarithm, laws-of-logarithm, exponential-function, derivative, chain-rule, slope-inequalities-for-convex-functions, limits-of-monotone-functions, limit-of-sequence]
proof: full
sources:
  - ref: duminil-copin-ising-potts-lectures
    loc: "4.2절, Exercise 33 (Kramers-Wannier duality), p.40; Proposition 4.2, p.39"
    checked: original
    note: "출처의 연습문제는 짝수 부분그래프와 쌍대 그래프의 스핀 배열을 짝짓고, 두 전개가 상수배를 빼고 같아지는 β* 를 찾으라고 한다. (2)는 상자에서 그 상수까지 적은 답이고, (3)과 (4)는 이것을 상자를 키운 극한으로 옮긴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$\cosh$, $\sinh$, $\tanh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]과 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. $\beta > 0$이면 $0 < \tanh\beta < 1$이므로
$$
\begin{gathered}
\beta^* = -\tfrac{1}{2}\ln\tanh\beta, \\
\text{곧 } \exp(-2\beta^*) = \tanh\beta
\end{gathered}
$$
로 양수 $\beta^*$를 정하고, 이것을 $\beta$의 **쌍대 역온도**(dual inverse temperature)라 한다. $G_{a,b} = (V, E)$와 $F$는 [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 것이고, $Z^+_F(\beta)$는 [[low-temperature-expansion|저온 전개]]의 것이다. $V$를 자리의 집합으로 보고 외부장이 $0$인 자유 경계 조건의 이징 모형의 분배함수를 $Z^{\mathrm f}_V(\beta)$로 쓴다. $\psi(\beta)$는 [[ising-pressure|압력]] $\psi_2(\beta, 0)$, 곧 $d = 2$이고 외부장이 $0$일 때의 압력을 줄여 쓴 것이다. 다음이 성립한다.

1. (쌍대 역온도) $\beta > 0$이면 $(\beta^*)^* = \beta$이고
   $$
   \sinh(2\beta)\sinh(2\beta^*) = 1
   $$
   이다. $\beta$를 $\beta^*$로 보내는 함수는 양의 실수 전체의 집합에서 자신으로의 순감소인 전단사이고 미분가능하며, 미분계수는 $-1/\sinh(2\beta)$이다. $\beta = \beta^*$인 $\beta$는
   $$
   \beta_{\mathrm{sd}} = \tfrac{1}{2}\ln(1 + \sqrt{2})
   $$
   하나이다.
2. (상자의 쌍대성) $a$, $b$가 자연수이고 $\beta > 0$이면
   $$
   \begin{aligned}
   Z^{\mathrm f}_V(\beta) = {} & 2^{|V|}(\cosh\beta)^{|E|} \\
   & \cdot \exp(-\beta^*|E|)\,Z^+_F(\beta^*)
   \end{aligned}
   $$
   이다.
3. (압력의 쌍대성) $\beta > 0$이면
   $$
   \psi(\beta) = \psi(\beta^*) + \ln\sinh(2\beta)
   $$
   이다.
4. (미분가능성)
   - (i) $\beta > 0$에서 $\psi$가 미분가능한 것은 정확히 $\beta^*$에서 미분가능할 때이다.
   - (ii) $\psi$가 미분가능하지 않은 양수가 정확히 하나 있다면 그것은 $\beta_{\mathrm{sd}}$이다.
   - (iii) $\beta_{\mathrm{sd}}$에서 $\psi$의 왼쪽 미분계수와 오른쪽 미분계수가 있고 그 합은 $2\sqrt{2}$이다. 특히 $\psi$가 $\beta_{\mathrm{sd}}$에서 미분가능하면 미분계수는 $\sqrt{2}$이다.
:::

:::english
The functions $\cosh$, $\sinh$, $\tanh$ are as defined earlier. If $\beta > 0$, then $0 < \tanh\beta < 1$, so
$$
\begin{gathered}
\beta^* = -\tfrac{1}{2}\ln\tanh\beta, \\
\text{that is, } \exp(-2\beta^*) = \tanh\beta,
\end{gathered}
$$
defines a positive number $\beta^*$, called the **dual inverse temperature** of $\beta$. The box grid graph $G_{a,b} = (V, E)$, its set $F$ of faces and $Z^+_F(\beta)$ are as defined earlier. Regarding $V$ as the set of sites, write $Z^{\mathrm f}_V(\beta)$ for the partition function of the Ising model with free boundary condition and zero external field. Write $\psi(\beta)$ for the pressure $\psi_2(\beta, 0)$, that is, the pressure for $d = 2$ and zero external field. The following hold.

1. (Dual inverse temperature) If $\beta > 0$, then $(\beta^*)^* = \beta$ and
   $$
   \sinh(2\beta)\sinh(2\beta^*) = 1.
   $$
   The function sending $\beta$ to $\beta^*$ is a strictly decreasing bijection of the set of positive real numbers onto itself, and it is differentiable with derivative $-1/\sinh(2\beta)$. The only $\beta$ with $\beta = \beta^*$ is
   $$
   \beta_{\mathrm{sd}} = \tfrac{1}{2}\ln(1 + \sqrt{2}).
   $$
2. (Duality in a box) If $a$, $b$ are natural numbers and $\beta > 0$, then
   $$
   \begin{aligned}
   Z^{\mathrm f}_V(\beta) = {} & 2^{|V|}(\cosh\beta)^{|E|} \\
   & \cdot \exp(-\beta^*|E|)\,Z^+_F(\beta^*).
   \end{aligned}
   $$
3. (Duality of the pressure) If $\beta > 0$, then
   $$
   \psi(\beta) = \psi(\beta^*) + \ln\sinh(2\beta).
   $$
4. (Differentiability)
   - (i) For $\beta > 0$, $\psi$ is differentiable at $\beta$ if and only if it is differentiable at $\beta^*$.
   - (ii) If there is exactly one positive number at which $\psi$ is not differentiable, then it is $\beta_{\mathrm{sd}}$.
   - (iii) At $\beta_{\mathrm{sd}}$ the left and right derivatives of $\psi$ exist and their sum is $2\sqrt{2}$. In particular, if $\psi$ is differentiable at $\beta_{\mathrm{sd}}$, its derivative there is $\sqrt{2}$.
:::

## 직관

고온 전개와 저온 전개는 모두 짝수 변 집합 위의 합입니다. 고온 전개에서는 꼭짓점에 놓인 스핀의 분배함수가 $(\tanh\beta)^{|M|}$의 합이고, 저온 전개에서는 칸에 놓인 스핀의 분배함수가 $\exp(-2\beta|M|)$의 합입니다. 두 식에서 변 하나의 값을 같게 놓으면 $\tanh\beta = \exp(-2\beta^*)$입니다. 꼭짓점 위의 모형을 역온도 $\beta$로 본 것과 칸 위의 모형을 역온도 $\beta^*$로 본 것이 앞의 상수만 빼고 같습니다.

$\beta$가 크면 $\beta^*$는 작습니다. 그래서 이 등식은 뜨거운 자석과 찬 자석을 맞바꿉니다. 한 온도에서 압력에 꺾인 데가 있으면 쌍대인 온도에도 있습니다. 꺾인 데가 하나뿐이라면 자기 자신과 쌍대인 온도일 수밖에 없습니다.

이 논증은 꺾인 데가 하나뿐이라는 것을 보이지 않습니다. 이 강의에서는 자기쌍대 역온도가 실제로 임계 역온도와 같다는 것을 증명하지 않습니다. 증명하는 것은 조건이 붙은 (4)뿐입니다.

:::figure{name="kramers-wannier-duality" alt="왼쪽은 가로 네 칸, 세로 세 칸인 상자의 칸마다 놓은 스핀과, 스핀이 다른 두 칸 사이의 변을 굵게 그은 그림. 오른쪽은 β를 β*로 보내는 감소하는 곡선과 대각선이 β_sd에서 만나는 그림."}
면에 놓은 스핀 배열과, 스핀이 어긋난 두 면 사이의 변으로 이루어진 짝수 변 집합 $M$입니다. 이 $M$은 면 위의 모형의 저온 전개에서 $\exp(-2\beta^*|M|)$을, 꼭짓점 위의 모형의 고온 전개에서 $(\tanh\beta)^{|M|}$을 내고, 두 수는 같습니다. $\beta$를 키우면 $\beta^*$가 작아지고, 둘은 $\beta_{\mathrm{sd}}$에서만 같습니다.
:::

## 증명

:::idea
한 상자의 두 전개를 $\tanh\beta = \exp(-2\beta^*)$로 맞춘 다음, 로그를 취해 자리의 수로 나누고 상자를 키운다.
:::

:::hint
꼭짓점은 $(N + 1)^2$개, 칸은 $N^2$개, 변은 $2N(N + 1)$개이다. 비의 극한은 무엇인가?
:::

:::proof
**(1)** 쌍곡탄젠트와 역쌍곡함수의 (3)에 의해
$$
\begin{aligned}
\tanh\beta^* &= \frac{1 - \exp(-2\beta^*)}{1 + \exp(-2\beta^*)} \\
&= \frac{1 - \tanh\beta}{1 + \tanh\beta} \\
&= \frac{\cosh\beta - \sinh\beta}{\cosh\beta + \sinh\beta} \\
&= \exp(-2\beta)
\end{aligned}
$$
이므로 $(\beta^*)^* = \beta$이다. 따라서 $\beta$를 $\beta^*$로 보내는 함수는 전단사이고, $\tanh$와 $\ln$이 순증가이므로 순감소이다. 또
$$
\begin{aligned}
2\sinh(2\beta^*) &= \frac{1}{\tanh\beta} - \tanh\beta \\
&= \frac{(\cosh\beta)^2 - (\sinh\beta)^2}{\sinh\beta\cosh\beta} \\
&= \frac{2}{\sinh(2\beta)}
\end{aligned}
$$
이다. 미분계수는 연쇄법칙과 $\tanh'\beta = (\cosh\beta)^{-2}$에 의해
$$
\begin{aligned}
-\frac{1}{2}\cdot\frac{(\cosh\beta)^{-2}}{\tanh\beta} &= -\frac{1}{2\sinh\beta\cosh\beta} \\
&= -\frac{1}{\sinh(2\beta)}
\end{aligned}
$$
이다. $\beta = \beta^*$이면 $\sinh(2\beta)^2 = 1$이고 $\sinh(2\beta) > 0$이므로 $\sinh(2\beta) = 1$이다. 거꾸로 $\sinh(2\beta) = 1$이면 $\sinh(2\beta^*) = 1$이고 $\sinh$가 단사이므로 $\beta = \beta^*$이다. $\sinh u = 1$인 $u$는 $\ln(1 + \sqrt{2})$ 하나이다(쌍곡코사인과 쌍곡사인의 (6)).

**(2)** [[high-temperature-expansion|고온 전개]]의 (1)을 $J_e = \beta$, $A = \emptyset$으로 쓰면
$$
\begin{aligned}
&Z^{\mathrm f}_V(\beta) \\
&\quad = 2^{|V|}(\cosh\beta)^{|E|}\sum_{M}(\tanh\beta)^{|M|}
\end{aligned}
$$
이다. $M$은 짝수 변 집합 전체를 움직인다. $\tanh\beta = \exp(-2\beta^*)$이므로 저온 전개의 (2)에 의해 이 합은 $\exp(-\beta^*|E|)Z^+_F(\beta^*)$이다.

**(3)** $n$이 자연수이고 $N = 2n + 1$이라 하자. $a = b = N$으로 두면 $|V| = (N + 1)^2$, $|E| = 2N(N + 1)$, $|F| = N^2$이다. (2)의 로그를 $|V|$로 나누면
$$
\begin{aligned}
&\frac{\ln Z^{\mathrm f}_V(\beta)}{|V|} \\
&\quad = \ln 2 + \frac{|E|}{|V|}(\ln\cosh\beta - \beta^*) \\
&\qquad + \frac{|F|}{|V|}\cdot\frac{\ln Z^+_F(\beta^*)}{|F|}
\end{aligned}
$$
이다. $V$는 $\{1, \dots, N + 1\}^2$을 평행이동한 것이고 $F$는 $\Lambda_n$을 평행이동한 것이다. 분배함수는 자리의 집합을 평행이동해도 같으므로([[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (1)), $n$이 커지면 [[ising-pressure|압력의 존재]]의 (1)과 (2)에 의해 왼쪽은 $\psi(\beta)$로, $\frac{1}{|F|}\ln Z^+_F(\beta^*)$는 $\psi(\beta^*)$로 수렴한다. $|E|/|V|$는 $2$로, $|F|/|V|$는 $1$로 수렴하므로
$$
\begin{aligned}
\psi(\beta) &= \ln 2 + 2\ln\cosh\beta - 2\beta^* \\
&\quad + \psi(\beta^*) \\
&= \ln\bigl(2(\cosh\beta)^2\tanh\beta\bigr) \\
&\quad + \psi(\beta^*)
\end{aligned}
$$
이다. $2(\cosh\beta)^2\tanh\beta = 2\sinh\beta\cosh\beta = \sinh(2\beta)$이다.

**(4)** (i) $\beta^*$에서 $\psi$가 미분가능하면, $\beta$에서의 값이 $\beta^*$인 함수가 미분가능하므로 연쇄법칙과 (3)에 의해 $\psi$는 $\beta$에서 미분가능하다. $(\beta^*)^* = \beta$이므로 역도 성립한다.

(ii) $\psi$가 미분가능하지 않은 양수가 $\beta$ 하나뿐이면 (i)에 의해 $\beta^*$도 그런 수이므로 $\beta = \beta^*$이고, (1)에 의해 $\beta = \beta_{\mathrm{sd}}$이다.

(iii) $s = \beta_{\mathrm{sd}}$라 하자. 압력의 존재의 (4)에 의해 $\psi$는 $[0, \infty)$에서 볼록이므로 차분몫 $q_s(\beta) = \dfrac{\psi(\beta) - \psi(s)}{\beta - s}$는 단조증가이다([[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식]]의 (2)). 따라서 $s$의 왼쪽에서의 극한 $m$과 오른쪽에서의 극한 $p$가 있다([[limits-of-monotone-functions|단조함수의 극한]]의 (1), (2)와 (4)). $\beta > s$이면 $\beta^* < s$이고, $\sinh(2s) = 1$이므로 (3)에 의해
$$
\begin{aligned}
q_s(\beta) = {} & q_s(\beta^*)\cdot\frac{\beta^* - s}{\beta - s} \\
& + \frac{\ln\sinh(2\beta)}{\beta - s}
\end{aligned}
$$
이다. $\beta$가 오른쪽에서 $s$로 가면 $\beta^*$는 왼쪽에서 $s$로 간다. (1)에 의해 $\dfrac{\beta^* - s}{\beta - s}$는 $-1/\sinh(2s) = -1$로 가고, 마지막 항은 $\ln\sinh(2\beta)$의 $s$에서의 미분계수 $2\cosh(2s)/\sinh(2s) = 2\sqrt{2}$로 간다($(\cosh 2s)^2 = 1 + 1$). 따라서 $p = -m + 2\sqrt{2}$이다. $\psi$가 $s$에서 미분가능하면 $p = m$이므로 미분계수는 $\sqrt{2}$이다.
:::

## 예시와 반례

:::example[칸이 하나인 상자]
$a = b = 1$이면 $V$는 길이 $4$인 사이클의 네 꼭짓점이고 $F$는 자리 하나입니다. $Z^{\mathrm f}_V(\beta) = 2^4(\cosh\beta)^4(1 + (\tanh\beta)^4)$이고 $Z^+_F(\beta^*) = \exp(4\beta^*) + \exp(-4\beta^*)$입니다. $\exp(-4\beta^*)Z^+_F(\beta^*) = 1 + \exp(-8\beta^*) = 1 + (\tanh\beta)^4$이므로 (2)가 맞습니다.
:::

:::example[쌍대인 두 역온도]
$\tanh\beta = \frac{1}{3}$이면 $\beta = \frac{1}{2}\ln 2 \approx 0.347$이고 $\beta^* = \frac{1}{2}\ln 3 \approx 0.549$입니다. $\sinh(\ln 2) = \frac{3}{4}$, $\sinh(\ln 3) = \frac{4}{3}$이므로 곱이 $1$입니다. (3)은 두 압력의 차가 $\psi\bigl(\tfrac{1}{2}\ln 2\bigr) - \psi\bigl(\tfrac{1}{2}\ln 3\bigr) = \ln\frac{3}{4}$임을 말합니다. 압력의 값을 몰라도 차는 압니다. $\beta_{\mathrm{sd}} \approx 0.441$은 두 수 사이에 있습니다.
:::

:::counterexample[등식과 볼록성만으로는 꺾인 점의 개수를 모른다]
$H(\beta) = \ln 2 + 2\ln\cosh\beta$라 합시다. (3)의 증명의 마지막 계산에서 $H(\beta) = 2\beta^* + \ln\sinh(2\beta)$이고, $\beta$와 $\beta^*$를 바꾸면 $2\beta = H(\beta^*) + \ln\sinh(2\beta)$입니다. 따라서
$$
\begin{aligned}
&\varphi(\beta) = \max\bigl\{H(\beta),\ 2\beta, \\
&\quad \tfrac{1}{2}(H(\beta) + 2\beta) + \tfrac{1}{4}\ln 2\bigr\}
\end{aligned}
$$
로 정한 볼록함수 $\varphi$도 $\varphi(\beta) = \varphi(\beta^*) + \ln\sinh(2\beta)$를 만족합니다. $H(\beta) - 2\beta$는 $\beta$가 $0$에서 $\infty$로 갈 때 $\ln 2$에서 $-\ln 2$로 줄어들고, $\varphi$는 이 차가 $\frac{1}{2}\ln 2$인 점과 $-\frac{1}{2}\ln 2$인 점의 두 곳에서 꺾입니다. 두 점은 서로 쌍대입니다. 그러므로 꺾인 점이 하나라는 (4)의 (ii)의 가정은 따로 증명해야 합니다.
:::

## 확인 질문

:::check[β = 0 의 쌍대 역온도는 왜 정의하지 않는가?]
$\tanh 0 = 0$이고 $\exp(-2\beta^*) = 0$인 실수 $\beta^*$는 없기 때문입니다. $\beta$가 $0$에 가까워지면 $\beta^*$는 한없이 커집니다.
:::

:::check[상자의 쌍대성에서 왼쪽은 자유 경계 조건이고 오른쪽은 + 경계 조건인데, 압력의 쌍대성에는 왜 경계 조건이 나타나지 않는가?]
압력은 경계 조건에 따라 달라지지 않는 극한이기 때문입니다. 경계 조건이 바꾸는 $\ln Z$의 양은 둘레의 길이의 $\beta$배 이하이고, 자리의 수로 나누면 $0$으로 갑니다.
:::
