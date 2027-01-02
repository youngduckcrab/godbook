---
title: 경계적분방정식의 가짜 공명
title_en: Spurious Resonances of Boundary Integral Equations
aliases: [가짜 공명, 허위 공명, 불규칙 진동수, 적분방정식의 내부 공명, spurious resonance, irregular frequency, fictitious frequency, interior resonance of an integral equation]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35P25", "45B05"]
level: grad
summary: "바깥의 산란 문제를 단일층이나 이중층 하나만으로 적분방정식으로 바꾸면, 안쪽이 울리는 파수에서 그 방정식이 유일하게 풀리지 않는다는 것을 증명한다. 구면에서는 그런 파수를 모두 구하고, 결합 적분방정식의 고윳값은 어떤 파수에서도 0 이 아니라는 것을 계산으로 보인다."
requires: [combined-field-integral-equation, normal-derivatives-of-layer-potentials, double-layer-potential, single-layer-potential, helmholtz-representation-formula, uniqueness-for-exterior-helmholtz-problems, spherical-hankel-functions, plane-wave-expansion, orthogonality-of-spherical-harmonics, completeness-of-spherical-harmonics, weakly-singular-integrals-on-a-smooth-surface, divergence-theorem-on-smooth-domains, compact-operator, spectrum-of-a-compact-operator, intermediate-value-theorem]
proof: full
sources:
  - ref: betcke-et-al-combined-potential-operators
    loc: "1절 pp.2–3(결합 방정식과 조건수), 2.1절 pp.4–5(구면), 2.7절 p.15(결합 상수의 선택), 4.1절 p.19(원에서의 계산)"
    checked: original
    note: "출처는 결합 방정식의 작용소의 제곱적분 노름에 관한 조건수를 다룬다. 출처의 작용소는 이 항목의 것의 2 배이다. 이 항목은 결합하지 않은 두 방정식이 단사가 아닌 파수를 안쪽 문제의 해로 설명하고, 구면의 고윳값을 구면 베셀 함수로 적는다. 예시 '결합 방정식의 고윳값의 크기'는 출처가 4.1절에서 원의 작용소와 그 역의 노름을 여러 파수에서 계산하는 것과 같은 발상이다. 표의 수는 (3)의 식으로 이 사이트에서 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D \subseteq \mathbb{R}^3$은 경계가 매끄러운 유계 열린집합, $\nu$는 바깥쪽 단위법벡터, $E = \mathbb{R}^3 - \overline{D}$이고 $k > 0$이다. $X = C(\partial D)$는 연속함수 $\partial D \to \mathbb{C}$의 공간이고 $i_X$는 그 항등함수이다. $\operatorname{SL}_k$, $\operatorname{Sl}_k$는 [[single-layer-potential|단일층 퍼텐셜]], $\operatorname{DL}_k$, $\operatorname{Dl}_k$는 [[double-layer-potential|이중층 퍼텐셜]], $\partial_\nu^-$는 [[normal-derivatives-of-layer-potentials|층 퍼텐셜의 법선도함수]]의 것이다. $C^1(\overline{D})$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리]]의 것이고 복소숫값 함수에는 실수부와 허수부로 쓴다.

다음이 성립한다.

1. (**안쪽의 울림**)
   - (i) $v \in C^1(\overline{D})$가 $D$에서 두 번 연속미분가능하고 $\operatorname{lap}v + k^2v = 0$이며 영함수가 아니라 하자. $\partial D$에서 $\partial_\nu v = 0$이면 $\varphi = v|_{\partial D}$는 영함수가 아니고 $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$이다. $\partial D$에서 $v = 0$이면 $\varphi = \partial_\nu v$는 영함수가 아니고 $\operatorname{Sl}_k\varphi = 0$이다.
   - (ii) $E$가 연결이고 $\varphi \in X$, $\varphi \ne 0$이라 하자. $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$이면 $v = \operatorname{DL}_k\varphi$는 $D$에서 영함수가 아닌 $\operatorname{lap}v + k^2v = 0$의 해이고, $\partial D$에서의 경계값은 $-\varphi$, $\partial_\nu^-v = 0$이다. $\operatorname{Sl}_k\varphi = 0$이면 $v = \operatorname{SL}_k\varphi$는 $D$에서 영함수가 아닌 해이고, $\partial D$에서 $v = 0$, $\partial_\nu^-v = \varphi$이다.
2. (**구면의 가짜 공명**) $D = B(0, a)$이고 $b_n$은 [[plane-wave-expansion|평면파의 르장드르 전개]]의 것이라 하자.
   - (i) $\frac{1}{2}i_X + \operatorname{Dl}_k$가 단사인 것은 정확히 모든 $n \ge 0$에서 $b_n'(ka) \ne 0$일 때이다. $\operatorname{Sl}_k$가 단사인 것은 정확히 모든 $n \ge 0$에서 $b_n(ka) \ne 0$일 때이다.
   - (ii) $a = 1$이면 $\operatorname{Sl}_\pi$는 단사가 아니다. $\tan k = k$이면 $n = 0$에서, $(2 - k^2)\sin k = 2k\cos k$이면 $n = 1$에서 $b_n'(k) = 0$이므로 $\frac{1}{2}i_X + \operatorname{Dl}_k$는 단사가 아니다. 그런 $k$가 $(4.4, 4.6)$과 $(2, 2.2)$에 하나 이상씩 있고, 값은 약 $4.4934$와 $2.0816$이다.
   - (iii) (ii)의 파수에서도 바깥 디리클레 문제는 모든 $g \in X$에서 해를 정확히 하나 갖는다.
3. (**결합 방정식의 고윳값**) $D = B(0, a)$, $\eta \ne 0$은 실수이고 $T_k = \frac{1}{2}i_X + \operatorname{Dl}_k - i\eta\operatorname{Sl}_k$는 [[combined-field-integral-equation|결합 적분방정식]]의 작용소라 하자. $\mathsf{h}_n$이 [[spherical-hankel-functions|구면 한켈 함수]]이고
   $$
   \begin{aligned}
   &\tau_n = ika^2\,\mathsf{h}_n(ka) \\
   &\qquad \cdot \bigl(kb_n'(ka) - i\eta b_n(ka)\bigr)
   \end{aligned}
   $$
   이면 $n$차 구면조화함수 $Y$에서 $T_kY = \tau_nY$이다. 모든 $n \ge 0$에서 $\tau_n \ne 0$이고, $n \to \infty$일 때 $\tau_n \to \frac{1}{2}$이다.
4. (공명 가까이) $D = B(0, 1)$이고 $\sin k \ne 0$이면, $\operatorname{Sl}_k\varphi = c$($c$는 상수)인 상수 밀도 $\varphi$는 $c\,e^{-ik}\frac{k}{\sin k}$ 하나이다. 크기의 비 $\frac{k}{|\sin k|}$는 $k \to \pi$일 때 한없이 커진다. 같은 자료에서 $T_k\varphi = c$의 해의 크기의 비는 $1/|\tau_0|$이고, $\eta = k$이면 $k \to \pi$일 때 $1$로 간다.
:::

:::english
Let $D \subseteq \mathbb{R}^3$ be bounded and open with smooth boundary, $\nu$ the outward unit normal, $E = \mathbb{R}^3 - \overline{D}$, $k > 0$, $X = C(\partial D)$ (complex-valued) with identity map $i_X$; the layer potentials, boundary operators and $\partial_\nu^-$ are as in the entries cited above. $C^1(\overline{D})$ is used for real and imaginary parts.

1. (**Interior vibrations**) (i) Let $v \in C^1(\overline{D})$ be twice continuously differentiable in $D$, not identically zero, with $\operatorname{lap}v + k^2v = 0$. If $\partial_\nu v = 0$ on $\partial D$, then $\varphi = v|_{\partial D} \ne 0$ and $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$. If $v = 0$ on $\partial D$, then $\varphi = \partial_\nu v \ne 0$ and $\operatorname{Sl}_k\varphi = 0$. (ii) Let $E$ be connected and $0 \ne \varphi \in X$. If $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$, then $v = \operatorname{DL}_k\varphi$ is a nonzero solution in $D$ with boundary values $-\varphi$ and $\partial_\nu^-v = 0$. If $\operatorname{Sl}_k\varphi = 0$, then $v = \operatorname{SL}_k\varphi$ is a nonzero solution in $D$ with $v = 0$ on $\partial D$ and $\partial_\nu^-v = \varphi$.
2. (**Spurious resonances of a sphere**) Let $D = B(0, a)$. (i) $\frac{1}{2}i_X + \operatorname{Dl}_k$ is injective exactly when $b_n'(ka) \ne 0$ for all $n \ge 0$, and $\operatorname{Sl}_k$ exactly when $b_n(ka) \ne 0$ for all $n \ge 0$. (ii) For $a = 1$, $\operatorname{Sl}_\pi$ is not injective; $\frac{1}{2}i_X + \operatorname{Dl}_k$ is not injective when $\tan k = k$ ($b_0'(k) = 0$) or $(2 - k^2)\sin k = 2k\cos k$ ($b_1'(k) = 0$). Such $k$ exist in $(4.4, 4.6)$ and $(2, 2.2)$, about $4.4934$ and $2.0816$. (iii) At these wave numbers the exterior Dirichlet problem still has exactly one solution for every $g \in X$.
3. (**Eigenvalues of the combined equation**) Let $D = B(0, a)$, $\eta \ne 0$ real, $T_k = \frac{1}{2}i_X + \operatorname{Dl}_k - i\eta\operatorname{Sl}_k$ and $\tau_n = ika^2\mathsf{h}_n(ka)(kb_n'(ka) - i\eta b_n(ka))$. Then $T_kY = \tau_nY$ for spherical harmonics $Y$ of degree $n$, $\tau_n \ne 0$ for all $n$, and $\tau_n \to \frac{1}{2}$ as $n \to \infty$.
4. (Near a resonance) Let $D = B(0, 1)$ and $\sin k \ne 0$. For a constant $c$, the only constant density with $\operatorname{Sl}_k\varphi = c$ is $c\,e^{-ik}k/\sin k$, and the ratio $k/|\sin k|$ grows without bound as $k \to \pi$. For $T_k\varphi = c$ the ratio is $1/|\tau_0|$, which tends to $1$ as $k \to \pi$ when $\eta = k$.
:::

## 직관

바깥의 음장만 궁금한데도 층 퍼텐셜은 안쪽에도 음장을 만듭니다. 곡면의 안쪽을 공기가 든 통이라고 하면, 통은 어떤 파수에서 스스로 울립니다. 벽에서 압력이 $0$인 통과 벽에서 속도가 $0$인 통은 저마다 울리는 파수의 목록이 있습니다.

통이 울리는 파수에서 안쪽의 정상파를 그대로 만들면서 바깥에는 아무 소리도 내지 않는 밀도가 있습니다. 이 밀도를 적분방정식의 해에 더해도 바깥의 경계값은 달라지지 않습니다. 그래서 방정식의 해가 하나가 아니고, 해가 아예 없는 자료도 생깁니다. 바깥 문제에는 이런 파수가 없습니다. 소리가 먼 곳으로 빠져나가므로 바깥의 공기는 저 혼자 울리지 못합니다. 울림은 문제가 아니라 푸는 방법에 붙어 온 것입니다. 그래서 가짜 공명이라 부릅니다.

두 방정식이 서로 다른 통과 짝지어진다는 것이 눈여겨볼 점입니다. 바깥의 경계값을 맞추는 이중층 방정식은 속도가 $0$인 통과, 단일층 방정식은 압력이 $0$인 통과 짝입니다. 둘을 허수의 비로 섞은 결합 방정식의 짝은 벽이 에너지를 나르는 통이고, 그런 통은 어떤 실수 파수에서도 울리지 않습니다.

컴퓨터로 풀 때는 공명인 파수를 정확히 피해도 소용이 없습니다. 가까이 가기만 해도 밀도가 몹시 커지고, 작용소를 조금 잘못 계산한 것이 답에서 크게 불어납니다.

:::figure{name="spurious-resonances-of-boundary-integral-equations" alt="위 그림은 파수 4.5에서 차수마다의 고윳값의 크기이다. 결합 방정식의 동그란 점은 모두 2분의 1 가까이나 그 위에 있고, 이중층 방정식의 네모난 점은 차수 0과 3에서 0에 아주 가깝다. 아래 그림은 파수에 따른 하한으로, 이중층 방정식은 여러 파수에서 0까지 내려가고 결합 방정식은 2분의 1 가까이에 머문다."}
$a = 1$인 구면에서 (3)의 식으로 계산한 $|\tau_n|$입니다. $\eta = 0$은 이중층 방정식 $\frac{1}{2}i_X + \operatorname{Dl}_k$이고, $b_n'(k) = 0$인 $n$이 있는 파수마다 $0$으로 내려갑니다. $\eta = k$인 결합 방정식은 그런 곳에서도 $\frac12$ 둘레에 머뭅니다. $\eta$를 작게 잡으면 공명의 흔적이 다시 나타납니다. 하한은 $n \le 40$인 값과 극한 $\frac12$ 가운데 가장 작은 것으로 어림했고, 오차는 $0.002$쯤입니다.
:::

## 증명

:::idea
안쪽의 해를 표현 공식에 넣으면 밀도가 나오고, 거꾸로 바깥이 조용한 밀도에 점프 관계를 쓰면 안쪽의 해가 나옵니다. 구면에서는 층 작용소가 구면조화함수를 상수배하므로 그 상수의 영점만 보면 됩니다.
:::

:::hint
표현 공식은 $D$의 해 $v$에 대하여 $E$의 점에서는 $0$을 줍니다. 그 식의 바깥쪽 경계값을 읽으세요.
:::

:::hint
구면에서 두 층 작용소의 핵은 거리만의 함수라서 대칭입니다. 단사가 아닌지 보려면 영함수가 되는 밀도와 구면조화함수의 곱을 적분하세요.
:::

:::proof
**(1)의 (i).** [[helmholtz-representation-formula|표현 공식]]의 (1)에 의해 $D$에서 $v = \operatorname{SL}_k\partial_\nu v - \operatorname{DL}_kv$, $E$에서 $0 = \operatorname{SL}_k\partial_\nu v - \operatorname{DL}_kv$이다(밀도는 경계값이다). $\partial_\nu v = 0$이면 $\varphi = v|_{\partial D}$에서 $D$에서 $v = -\operatorname{DL}_k\varphi$이므로 $\varphi \ne 0$이고, $E$에서 $\operatorname{DL}_k\varphi = 0$이므로 그 바깥쪽 경계값 $\operatorname{Dl}_k\varphi + \frac{1}{2}\varphi$도 $0$이다. $\partial D$에서 $v = 0$이면 $\varphi = \partial_\nu v$에서 $D$에서 $v = \operatorname{SL}_k\varphi$이므로 $\varphi \ne 0$이고, $\operatorname{SL}_k\varphi$는 연속이며 $E$에서 $0$이므로 $\operatorname{Sl}_k\varphi = 0$이다.

**(1)의 (ii).** 첫 경우에 $u = \operatorname{DL}_k\varphi$는 $E$에서 방사하는 해이고 바깥쪽 경계값이 $0$이다. $E$가 연결이므로 [[uniqueness-for-exterior-helmholtz-problems|바깥 문제의 유일성]]의 (1)에 의해 $E$에서 $u = 0$이다. 점프 관계에 의해 안쪽 경계값은 $-\varphi$이므로 $D$에서 $u$는 영함수가 아니다. 층 퍼텐셜의 법선도함수의 (2)에 의해 $\partial_\nu^-u$가 있고 $\partial_\nu^+u = 0$과 같다. 둘째 경우에 $u = \operatorname{SL}_k\varphi$도 같은 까닭으로 $E$에서 $0$이고 $\partial D$에서 $0$이다. 같은 항목의 (1)에 의해 $\partial_\nu^-u = \partial_\nu^+u + \varphi = \varphi \ne 0$이므로 $D$에서 영함수가 아니다.

**(2).** $Y$가 $n$차 [[orthogonality-of-spherical-harmonics|구면조화함수]]이면 법선도함수의 (4)에서
$$
\begin{aligned}
&(\tfrac{1}{2}i_X + \operatorname{Dl}_k)Y \\
&\quad = ik^2a^2\,b_n'(ka)\mathsf{h}_n(ka)Y, \\
&\operatorname{Sl}_kY = ika^2\,b_n(ka)\mathsf{h}_n(ka)Y
\end{aligned}
$$
이다. $b_n'(ka) = 0$이나 $b_n(ka) = 0$인 $n$이 있으면 해당하는 작용소는 단사가 아니다. 거꾸로 모든 $n$에서 $b_n'(ka) \ne 0$이고 $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$이라 하자. $\mathsf{h}_n$은 영점이 없으므로(구면 한켈 함수의 (2)) 위의 상수는 모두 $0$이 아니다. 구면에서 $\operatorname{Dl}_k$의 핵은 대칭이므로 [[weakly-singular-integrals-on-a-smooth-surface|매끄러운 곡면의 약한 특이 적분]]의 (2)의 (iii)에서
$$
\begin{aligned}
0 &= \int_{\partial D}\bigl((\tfrac{1}{2}i_X + \operatorname{Dl}_k)\varphi\bigr)Y\,d\sigma \\
&= ik^2a^2\,b_n'(ka)\mathsf{h}_n(ka)\int_{\partial D}\varphi Y\,d\sigma
\end{aligned}
$$
이다. 모든 $n$과 $Y$에서 $\int\varphi Y\,d\sigma = 0$이므로 [[completeness-of-spherical-harmonics|구면조화함수의 완비성]]의 (5)를 실수부와 허수부에 써서 $\varphi = 0$이다. $\operatorname{Sl}_k$도 같다.

(ii) $b_0(x) = \frac{\sin x}{x}$, $b_1(x) = \frac{\sin x}{x^2} - \frac{\cos x}{x}$이다(구면 한켈 함수의 정의의 실수부). $b_0(\pi) = 0$이고
$$
\begin{aligned}
b_0'(x) &= \frac{x\cos x - \sin x}{x^2}, \\
b_1'(x) &= \frac{2x\cos x - (2 - x^2)\sin x}{x^3}
\end{aligned}
$$
이므로 영점의 조건이 나온다. $x\cos x - \sin x$는 $x = 4.4$에서 약 $-0.401$, $x = 4.6$에서 약 $0.478$이고, $b_1'$은 $x = 2$에서 약 $0.0193$, $x = 2.2$에서 약 $-0.0275$이므로 [[intermediate-value-theorem|사잇값 정리]]에서 영점이 있다.

(iii) $B(0, 1)$의 바깥은 연결이므로 결합 적분방정식의 (2)가 준다.

**(3).** $T_kY$의 식은 (2)의 두 식에서 나온다. $b_n(ka)$와 $b_n'(ka)$는 실수이고 구면 한켈 함수의 (2)의 등식에 의해 동시에 $0$일 수 없으므로 괄호는 $0$이 아니고, $\mathsf{h}_n(ka) \ne 0$이다. $\mu_n = \tau_n - \frac{1}{2}$은 [[compact-operator|콤팩트 작용소]] $\operatorname{Dl}_k - i\eta\operatorname{Sl}_k$의 고윳값이고 모든 $n$차 구면조화함수가 그 고유벡터이다. $\varepsilon > 0$이면 절댓값이 $\varepsilon$ 이상인 고윳값은 유한 개이고([[spectrum-of-a-compact-operator|콤팩트 작용소의 스펙트럼]]의 (1)) 저마다의 고유공간은 유한차원이다(콤팩트 작용소의 (8)). 차수가 다른 구면조화함수는 직교하므로, $|\mu_n| \ge \varepsilon$인 $n$은 유한 개이다.

**(4).** (3)과 (2)의 식에서 $n = 0$, $a = 1$로 두면 $\operatorname{Sl}_k1 = e^{ik}\frac{\sin k}{k}$이므로 적은 상수가 하나뿐인 상수 밀도이다. $T_k$에서는 $T_k1 = \tau_01$이고 해가 하나이므로 $\varphi = c/\tau_0$이다. $\eta = k$이면
$$
\tau_0 = e^{ik}\Bigl(\cos k - \frac{\sin k}{k} - i\sin k\Bigr)
$$
이므로 $k \to \pi$일 때 $|\tau_0| \to 1$이다.
:::

## 예시와 반례

:::example[파수가 원주율인 단위구면]
$a = 1$, $k = \pi$이고 바깥의 경계값이 $g = 1$이라 합시다. 바깥의 해는 $e^{i\pi(r - 1)}/r$입니다. 이것을 단일층 퍼텐셜로 쓸 수 있을까요? 핵이 대칭이므로 모든 밀도 $\varphi$에서
$$
\int_{\mathbb{S}^2}\operatorname{Sl}_\pi\varphi\,d\sigma = \int_{\mathbb{S}^2}\varphi\operatorname{Sl}_\pi1\,d\sigma = 0
$$
입니다. $g = 1$의 적분은 $4\pi$이므로 $\operatorname{Sl}_\pi\varphi = 1$인 연속인 밀도는 없습니다. 해는 멀쩡히 있는데 단일층 퍼텐셜의 꼴이 그것을 담지 못합니다.
:::

:::example[결합 방정식의 고윳값의 크기]
$a = 1$에서 $0 \le n \le 160$인 $|\tau_n|$의 가장 작은 값과 가장 큰 값을 (3)의 식으로 계산했습니다. 마지막 열은 $\eta = 0$인 이중층 방정식의 가장 작은 값입니다.

| $k$ | $\eta = k$, 최소 | $\eta = k$, 최대 | $\eta = 0$, 최소 |
|---|---|---|---|
| $1$ | $0.458$ | $0.894$ | $0.301$ |
| $\pi$ | $0.494$ | $1.244$ | $0.104$ |
| $5$ | $0.498$ | $1.353$ | $0.283$ |
| $10$ | $0.499$ | $1.659$ | $0.005$ |
| $20$ | $0.502$ | $2.058$ | $0.133$ |

$\eta = k$이면 가장 작은 값이 $\frac{1}{2}$ 둘레에 머뭅니다. 이중층 방정식은 $k = 10$에서 $0.005$까지 내려갑니다. $b_8'$의 영점 $10.0104$가 바로 옆에 있기 때문입니다. $10$이라는 파수에 특별한 것은 없고, 파수가 클수록 가짜 공명이 촘촘해져서 우연히 가까이 놓이기 쉽습니다.
:::

:::example[작용소를 천분의 일만큼 잘못 계산하기]
$a = 1$이고 경계값이 상수일 때 단일층 방정식에서 $\operatorname{Sl}_k1$의 값 $s_0 = e^{ik}\frac{\sin k}{k}$를 크기가 $0.001$ 이하인 $\delta$만큼 잘못 계산했다고 합시다. 밀도는 $1/s_0$ 대신 $1/(s_0 + \delta)$이 되고, 정확한 퍼텐셜에 넣으면 바깥 음장의 상대 오차는 $\frac{|\delta|}{|s_0 + \delta|}$입니다. $k = 3.1$이면 $|s_0| = 0.0134$이므로 오차가 $8.1\%$까지 커질 수 있습니다. $k = 3.14$이면 $|s_0| = 0.000507$이어서 $|\delta| = 0.001$인 오차는 답을 $66\%$ 이상 망칩니다. $\eta = k$인 결합 방정식에서는 $|\tau_0|$이 $1.013$과 $1.001$이므로 같은 $\delta$의 영향이 두 파수에서 모두 $0.11\%$ 아래입니다.
:::

:::counterexample[결합 상수가 순허수일 때]
$\eta$를 실수로 잡은 것은 꼭 필요합니다. $a = 1$, $\eta = i\beta$($\beta$는 실수)이면 (3)의 식의 괄호가 $kb_n'(k) + \beta b_n(k)$로 실수가 됩니다. $k = 2$에서 $n = 0$이면 $2b_0'(2) + \beta b_0(2)$가 $\beta = -\frac{2b_0'(2)}{b_0(2)} \approx 1.915$에서 $0$이므로, 그 $\beta$에서는 작용소가 단사가 아닙니다. 둘을 섞기만 해서는 모자라고 허수의 비로 섞어야 합니다.
:::

## 확인 질문

:::check[공명인 파수에서 해가 있는 자료 $g$ 에 대하여 이중층 방정식의 해를 아무 것이나 하나 골랐습니다. 바깥의 음장은 맞나요?]
맞습니다. 해끼리의 차 $\varphi$는 $(\frac{1}{2}i_X + \operatorname{Dl}_k)\varphi = 0$을 만족하고, $E$가 연결이면 (1)의 증명에서 본 대로 $E$에서 $\operatorname{DL}_k\varphi = 0$입니다. 밀도는 여럿이어도 바깥의 음장은 하나입니다. 문제는 해가 없는 $g$가 있다는 것과, 공명 가까이에서 오차가 불어난다는 것입니다.
:::

:::check[단위구면에서 $k = \pi$ 일 때 이중층 방정식은 상수 자료를 풀 수 있나요?]
풀 수 있습니다. $n = 0$인 고윳값은 $e^{ik}\bigl(\cos k - \frac{\sin k}{k}\bigr)$이고 $k = \pi$에서 $(-1)(-1) = 1$입니다. 그래서 밀도는 $g$ 자신입니다. 단일층과 이중층의 가짜 공명은 서로 다른 안쪽 문제에서 오므로, 상수 성분에서 한쪽이 공명일 때 다른 쪽은 멀쩡합니다.
:::
