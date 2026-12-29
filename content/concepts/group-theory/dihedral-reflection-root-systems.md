---
title: 계수가 2 인 반사 근계
title_en: Reflection Root Systems of Rank Two
aliases: [이면체군의 반사 근계, 평면의 반사 근계, I₂(m)형 반사 근계, dihedral root system, root system of type I2(m), reflection root systems of rank two]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "2 이상의 자연수 m마다 정2m각형의 꼭짓점은 계수가 2인 반사 근계이고 그 군의 원소는 2m개이다. 길이를 1로 고치면 계수가 2인 반사 근계는 직교사상으로 옮기는 것을 빼고 이것뿐이다. 근의 길이를 바꾸어 근계로 만들 수 있는 것은 m이 2, 3, 4, 6일 때뿐이다."
requires: [angles-between-simple-roots, simple-reflections-generate-a-reflection-group, simple-system-of-a-reflection-root-system, finite-reflection-group, reflection-root-system, root-system, norm-in-inner-product-space, orthogonal-map, plane-isometries-in-matrix-form, finite-subgroups-of-o2, dihedral-group, integers-modulo-n, external-direct-product, group-isomorphism, matrix-vector-product, matrix-product, weyl-group-acts-simply-transitively, inverse-cosine, cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, order-of-an-element, subgroup-generated-by-a-subset]
proof: full
sources:
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2절, Figure 2.2 와 그것을 설명하는 문단 p.17, 2.2.1절 p.18–19"
    checked: original
    note: "출처는 m = 5 인 Φ(I_2(5))의 양근과 단순계 {α, β}를 그림으로 보이고, 이것을 결정학적으로 만들 수 없다고 적는다. 바일 군이면 m 이 2, 3, 4, 6 가운데 하나여야 한다는 것과 근의 길이를 바꾸어 정수 조건을 맞춘다는 것도 적는다. (4)는 계수가 2 인 경우에 이 두 가지를 증명한 것이다."
  - ref: singla-finite-coxeter-groups
    loc: "1.1절, Example 1.3 p.3 과 Example 1.10 p.4; 1.4절, 첫 문단 p.6"
    checked: original
    note: "Example 1.3 은 정 n 각형의 대칭군이 평면의 두 반사로 생성된 유한 반사군이라고 적는다. Example 1.10 은 m = 4 인 경우에 길이를 바꾼 것이고, 예시 '길이가 두 가지인 근계'가 이 집합이다. 1.4절은 생성원이 둘인 유한 콕세터 군이 m = 2 이면 원소가 둘인 군 두 개의 직곱이고 m 이 3 이상이면 이면체군이라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반사 근계와 그 계수, $\hat{\Phi}$는 [[reflection-root-system|반사 근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 단순계와 양근은 [[simple-system-of-a-reflection-root-system|단순계와 양근]], $u(\omega) = (\cos\omega, \sin\omega) \in \mathbb{R}^2$는 [[angles-between-simple-roots|두 단순근 사이의 각]]의 것이다. $\operatorname{Rt}(\theta)$와 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $D_m$($m \ge 3$)은 [[dihedral-group|이면체군]], $\mathbb{Z}_2$는 [[integers-modulo-n|법 n의 정수]]의 덧셈군, $\times$는 [[external-direct-product|두 군의 직곱]]이다.

$m \ge 2$가 정수일 때
$$
\begin{aligned}
&\Phi(\mathrm{I}_2(m)) \\
&\quad = \{u(k\pi/m) : k \in \mathbb{Z}\} \\
&\quad = \{u(k\pi/m) : 0 \le k \le 2m - 1\}
\end{aligned}
$$
로 둔다. 원점을 중심으로 하는 정$2m$각형의 꼭짓점 전체이다. 두 표시가 같은 집합이라는 것은 (1)의 증명에서 본다.

다음이 성립한다. $m \ge 2$는 정수이다.

1. (반사 근계와 군) $\Phi = \Phi(\mathrm{I}_2(m))$은 $\mathbb{R}^2$ 안의 반사 근계이고, 원소가 $2m$개이며 계수는 $2$이다. $W(\Phi)$는
   $$
   \begin{aligned}
   &\{\operatorname{Rt}(2\pi k/m) : k \in \mathbb{Z}\} \\
   &\ \cup \{\operatorname{Rf}(\pi + 2\pi k/m) : k \in \mathbb{Z}\}
   \end{aligned}
   $$
   의 행렬 $A$마다 $x$를 $Ax$로 보내는 사상을 모은 군이고, 원소는 $2m$개이다. $m \ge 3$이면 $W(\Phi) \cong D_m$이고, $m = 2$이면 $W(\Phi) \cong \mathbb{Z}_2 \times \mathbb{Z}_2$이다.
2. (단순계) $\{u(0), u(\pi - \pi/m)\}$은 $\Phi(\mathrm{I}_2(m))$의 단순계이고, 그 양근 전체는 $u(k\pi/m)$($0 \le k \le m - 1$)의 $m$개이다. 두 단순근의 반사의 곱의 위수는 $m$이다.
3. (계수가 $2$이면 이것뿐이다) $\Phi$가 유한차원 실내적공간 $E$ 안의 계수가 $2$인 반사 근계라 하자. $T(\Phi(\mathrm{I}_2(m))) = \hat{\Phi}$인 직교사상 $T : \mathbb{R}^2 \to E$가 있는 정수 $m \ge 2$가 정확히 하나 있고, $m = |\Phi|/2$이다. $\{\alpha, \beta\}$가 $\Phi$의 단순계이면 $m$은 $s_\alpha s_\beta$의 위수이다. 또 $W(\Phi)$의 원소는 $2m$개이다.
4. (근계로 만들 수 있는 것) $\hat{\Psi} = \Phi(\mathrm{I}_2(m))$인 $\mathbb{R}^2$ 안의 [[root-system|근계]] $\Psi$가 있는 것은 정확히 $m \in \{2, 3, 4, 6\}$일 때이다.
:::

:::english
For an integer $m\ge2$ let $\Phi(\mathrm{I}_2(m)) = \{u(k\pi/m) : 0\le k\le 2m-1\}\subseteq\mathbb{R}^2$, where $u(\omega)=(\cos\omega,\sin\omega)$; these are the vertices of a regular $2m$-gon centred at the origin.

1. $\Phi(\mathrm{I}_2(m))$ is a reflection root system of rank $2$ with $2m$ elements. Its group consists of the maps given by the matrices $\operatorname{Rt}(2\pi k/m)$ and $\operatorname{Rf}(\pi+2\pi k/m)$, has order $2m$, and is isomorphic to $D_m$ if $m\ge3$ and to $\mathbb{Z}_2\times\mathbb{Z}_2$ if $m=2$.
2. $\{u(0),u(\pi-\pi/m)\}$ is a simple system, with positive roots $u(k\pi/m)$, $0\le k\le m-1$; the product of the two simple reflections has order $m$.
3. If $\Phi$ is a reflection root system of rank $2$ in $E$, there is exactly one integer $m\ge2$ for which some linear orthogonal map $T:\mathbb{R}^2\to E$ satisfies $T(\Phi(\mathrm{I}_2(m)))=\hat\Phi$. We have $m=|\Phi|/2$, $m$ is the order of $s_\alpha s_\beta$ for any simple system $\{\alpha,\beta\}$, and $|W(\Phi)|=2m$.
4. There is a root system $\Psi$ in $\mathbb{R}^2$ with $\hat\Psi=\Phi(\mathrm{I}_2(m))$ iff $m\in\{2,3,4,6\}$.
:::

## 직관

평면에서 한 점을 지나는 거울들이 서로를 비추어 제자리로 돌아오려면, 거울들이 같은 간격으로 놓여야 합니다. 거울이 $m$장이면 간격은 $\pi/m$이고, 수직인 화살표를 양쪽으로 세우면 정$2m$각형의 꼭짓점이 됩니다. (3)은 거울이 두 장 이상일 때 다른 배치가 없다는 말입니다. 거울 두 장이 가장 가까이 붙어 있는 곳을 하나 보면 나머지 거울은 모두 그 두 장이 만든 상입니다.

$m$이 짝수이면 군은 꼭짓점을 두 패로 나눕니다. 한 꼭짓점에서 출발해 거울에 비추면 하나 건너 하나씩의 꼭짓점만 나옵니다. 그래서 두 패의 길이를 따로 정할 수 있습니다. $m$이 홀수이면 모든 꼭짓점이 한 패여서 길이가 모두 같아야 합니다.

(4)는 두 패의 길이를 잘 골라 정수 조건까지 맞출 수 있는 $m$이 네 가지뿐이라고 말합니다. 근계만 다루는 이론에서 정오각형의 대칭을 볼 수 없는 까닭이 이것입니다.

## 증명

:::idea
(1)과 (2)는 각의 계산입니다. (3)에서는 단순근 두 개를 $\Phi(\mathrm{I}_2(m))$의 단순근 두 개에 겹칩니다. 반사 근계는 단순계에서 단순 반사로 모두 나오므로, 단순계가 겹치면 전체가 겹칩니다. (4)는 $4(\cos(\pi/m))^2$이 정수인지를 묻는 것으로 바뀝니다.
:::

:::hint
(4)에서 $n(\alpha, \beta)\,n(\beta, \alpha)$를 두 근의 각만으로 써 보세요. $m = 5$일 때 이 수는 어느 두 정수 사이에 있을까요?
:::

:::proof
두 단순근 사이의 각의 (1)에 의해
$$
\begin{aligned}
&s_{u(j\pi/m)}(u(k\pi/m)) \\
&\quad = u((2j - k + m)\pi/m)
\end{aligned}
$$
이다. 또 $u(\omega) = u(\psi)$인 것은 정확히 $\omega - \psi \in 2\pi\mathbb{Z}$일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)의 (3′)).

**(1)** $u(k\pi/m) = u(j\pi/m)$인 것은 정확히 $k - j$가 $2m$의 배수일 때이므로, $\Phi(\mathrm{I}_2(m))$의 두 표시는 같은 집합이고 원소는 $2m$개이다. 모두 단위벡터이고 $-u(k\pi/m) = u((k + m)\pi/m)$이므로 모든 $\alpha \in \Phi$에서 $\mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이다. 위의 식에 의해 $\alpha, \beta \in \Phi$이면 $s_\alpha(\beta) \in \Phi$이므로, 반사 근계의 (1)에 의해 $\Phi$는 반사 근계이다. $0 < \pi/m < \pi$여서 $\sin(\pi/m) \ne 0$이므로 $u(0)$과 $u(\pi/m)$은 일차독립이고 계수는 $2$이다.

진술의 행렬의 집합을 $G$라 하자. 행렬로 적은 평면의 강체 운동의 (2)의 곱셈표에 의해 $G$는 곱과 역원에 대해 닫혀 있다. 두 단순근 사이의 각의 (1)에 의해 $s_{u(k\pi/m)}$의 행렬은 $\operatorname{Rf}(\pi + 2\pi k/m)$이고, 이들과 이들 둘씩의 곱 $\operatorname{Rt}(2\pi(k - j)/m)$이 $G$를 채운다. 행렬 $A$에 $x$를 $Ax$로 보내는 사상을 대응시키는 함수는 곱을 합성으로 옮기고 단사이므로([[matrix-product|행렬의 곱]]의 (1), [[matrix-vector-product|행렬과 벡터의 곱]]의 (5)), $W(\Phi)$는 $G$의 상이고 $W(\Phi) \cong G$이다. $G$는 [[finite-subgroups-of-o2|O(2)와 E(2)의 유한 부분군]]의 (2)의 (ii)에서 $n = m$, $\varphi = \pi$인 것이므로 그 항목의 $\mathrm{Dp}_m$과 켤레이고, 따라서 동형이다. 같은 항목의 (1)과 (5)에 의해 원소는 $2m$개이고, $m \ge 3$이면 $D_m$과, $m = 2$이면 $\mathbb{Z}_2 \times \mathbb{Z}_2$와 [[group-isomorphism|동형]]이다.

**(2)** $\theta = \pi - \pi/m$으로 두면 $\pi/2 \le \theta < \pi$이고 $\sin\theta > 0$이므로 $u(0)$과 $u(\theta)$는 일차독립이다. $0 \le \omega \le \theta$이면 덧셈정리에 의해
$$
\begin{aligned}
u(\omega) &= \frac{\sin(\theta - \omega)}{\sin\theta}\,u(0) \\
&\quad + \frac{\sin\omega}{\sin\theta}\,u(\theta)
\end{aligned}
$$
이고 두 계수는 $0$ 이상이다. 따라서 $0 \le k \le m - 1$이면 $u(k\pi/m)$의 계수는 모두 $0$ 이상이고, $m \le k \le 2m - 1$이면 $u(k\pi/m) = -u((k - m)\pi/m)$의 계수는 모두 $0$ 이하이다. 곧 $\{u(0), u(\theta)\}$는 단순계이고 양근은 앞의 $m$개이다. 두 반사의 곱 $s_{u(0)}s_{u(\theta)}$는 각이 $-2\theta$인 회전이고, $\operatorname{Rt}(-2\theta) = \operatorname{Rt}(2\pi/m)$이다. 정수 $k$에 대하여 $\operatorname{Rt}(2\pi k/m) = I$인 것은 정확히 $m \mid k$일 때이므로 위수는 $m$이다. 순서를 바꾼 곱은 이것의 역원이므로 위수가 같다([[order-of-an-element|원소의 위수]]의 (5)).

**(3)** 계수가 $2$이므로 단순계는 원소를 둘 갖는다(단순계와 양근의 (1)의 (ii)). $\{\alpha, \beta\}$를 $\Phi$의 단순계, $m$을 $s_\alpha s_\beta$의 위수라 하자. 두 단순근 사이의 각의 (2)와 (4)에 의해 $m \ge 2$이고, $T(u(0)) = \hat{\alpha}$, $T(u(\pi - \pi/m)) = \hat{\beta}$인 직교사상 $T : \mathbb{R}^2 \to E$가 있다. $\Phi' = T(\Phi(\mathrm{I}_2(m)))$은 $E$ 안의 반사 근계이고(반사 근계의 (4)의 (iii)) $\{\hat{\alpha}, \hat{\beta}\}$는 $\Phi'$의 단순계이다((2)와 단순계와 양근의 (5)). 이 집합은 $\hat{\Phi}$의 단순계이기도 하다(단순계와 양근의 (7)). [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (2)에 의해 $\hat{\Phi}$와 $\Phi'$은 둘 다, $\hat{\alpha}$나 $\hat{\beta}$를 반사 $s_{\hat{\alpha}}$, $s_{\hat{\beta}}$ 몇 개의 곱으로 옮긴 벡터 전체의 집합이다. 따라서 $\hat{\Phi} = \Phi'$이다.

거꾸로 정수 $m' \ge 2$와 직교사상 $T'$이 $T'(\Phi(\mathrm{I}_2(m'))) = \hat{\Phi}$를 만족하면, $T'$은 단사이고 $|\hat{\Phi}| = |\Phi|$이므로(반사 근계의 (3)) $2m' = |\Phi|$이다. 따라서 이런 정수는 $m = |\Phi|/2$ 하나뿐이다.

유한 반사군의 (5)에 의해 $W(\Phi) = W(\hat{\Phi}) = W(\Phi')$이다. $\Psi = \Phi(\mathrm{I}_2(m))$으로 두자. $\gamma \in \Psi$이면 $s_{T\gamma} \circ T = T \circ s_\gamma$이므로(반사 근계의 (4)의 (iii)), $W(\Phi')$의 원소 $w'$마다 $w' \circ T = T \circ w$인 $w \in W(\Psi)$가 있고, $W(\Psi)$의 원소 $w$마다 이런 $w' \in W(\Phi')$이 있다. $T$가 단사이므로 $w$는 $w'$으로 정해진다. $w'$의 $\Phi' = T(\Psi)$에서의 값은 $w$로 정해지므로 유한 반사군의 (3)에 의해 $w'$도 $w$로 정해진다. 따라서 두 군의 원소의 개수는 같고, (1)에 의해 $2m$이다.

**(4)** 그런 근계 $\Psi$가 있다고 하자. $u(0)$과 $u(\pi - \pi/m)$의 양수배인 $\alpha, \beta \in \Psi$를 잡으면
$$
\begin{aligned}
&n(\alpha, \beta)\,n(\beta, \alpha) \\
&\quad = \frac{4\langle \alpha, \beta \rangle^2}{\langle \alpha, \alpha \rangle \langle \beta, \beta \rangle} \\
&\quad = 4\langle \hat{\alpha}, \hat{\beta} \rangle^2 = 4(\cos(\pi/m))^2
\end{aligned}
$$
은 정수이다. $\cos$는 $[0, \pi]$에서 순감소이므로([[inverse-cosine|아크코사인]]의 (1)의 (i)) $m = 5$이면 $\cos(\pi/4) < \cos(\pi/5) < \cos(\pi/6)$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)에 의해 이 수는 $2$보다 크고 $3$보다 작다. $m \ge 7$이면 $\cos(\pi/6) < \cos(\pi/m) < 1$이므로 이 수는 $3$보다 크고 $4$보다 작다. 둘 다 정수가 아니다. 따라서 $m \in \{2, 3, 4, 6\}$이다.

거꾸로 $m \in \{2, 3, 4, 6\}$이라 하자. [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 (5)의 (ii), (iii)에 의해 원소가 $4$, $6$, $8$, $12$개인 계수가 $2$인 근계가 있으므로, 원소가 $2m$개인 것을 $\Psi'$이라 하고 $\Psi'$이 들어 있는 내적공간을 $E$라 하자. $\dim E = 2$이다. (3)에 의해 $T(\Phi(\mathrm{I}_2(m))) = \hat{\Psi}'$인 직교사상 $T : \mathbb{R}^2 \to E$가 있다. $T$는 동형사상이고 $T^{-1}$도 직교사상이다([[orthogonal-map|직교사상]]의 (6)). $\Psi = T^{-1}(\Psi')$은 $\mathbb{R}^2$ 안의 근계이고(근계의 (4)의 (v)), $T^{-1}$이 노름을 지키므로 $\hat{\Psi} = \Phi(\mathrm{I}_2(m))$이다.
:::

## 예시와 반례

:::example[거울 두 장이 직각인 경우]
$m = 2$이면 $\Phi(\mathrm{I}_2(2)) = \{\pm e_1, \pm e_2\}$입니다. 두 반사는 서로 교환하고, 군은 두 반사와 $i_{\mathbb{R}^2}$, $-i_{\mathbb{R}^2}$로 된 원소 네 개의 군입니다. 이 사이트는 $m = 2$인 이 군을 이면체군이라 부르지 않습니다.
:::

:::example[길이가 두 가지인 근계]
$\{\pm e_1, \pm e_2, \pm e_1 \pm e_2\}$는 원소가 $8$개인 근계입니다. 길이를 $1$로 고치면 정팔각형의 꼭짓점 $\Phi(\mathrm{I}_2(4))$가 됩니다. 한 단순계는 $\{e_1 - e_2, e_2\}$이고, 두 단순근의 각은 $3\pi/4 = \pi - \pi/4$입니다.
:::

:::counterexample[간격이 고르지 않은 거울 세 장]
$\mathbb{R}^2$에서 $\{\pm e_1, \pm e_2, \pm(e_1 + e_2)\}$는 반사 근계가 아닙니다. $s_{e_1}(e_1 + e_2) = -e_1 + e_2$가 들어 있지 않습니다. 원소가 $6$개이고 계수가 $2$인 반사 근계는 (3)에 의해 근의 방향이 정육각형의 꼭짓점 방향이어야 합니다.
:::

## 확인 질문

:::check[Φ(I₂(3))과 Φ(I₂(6))의 관계는 무엇일까요?]
$u(k\pi/3) = u(2k\pi/6)$이므로 $\Phi(\mathrm{I}_2(3)) \subseteq \Phi(\mathrm{I}_2(6))$입니다. 정십이각형의 꼭짓점 가운데 하나 건너 하나를 고르면 정육각형이 됩니다. 남은 여섯 개도 정육각형입니다. 길이가 두 가지인 원소 $12$개의 근계에서 긴 근과 짧은 근이 이 두 정육각형의 방향을 하나씩 차지합니다.
:::

:::check[m 이 5 일 때 근의 길이를 두 가지로 할 수 있을까요?]
없습니다. $u(j\pi/5)$의 반사는 $u(0)$을 $u((2j + 5)\pi/5)$로 보내므로 $u(0)$에서 홀수 번째 꼭짓점이 모두 나옵니다. 그 하나하나의 부호를 바꾸는 것도 반사이고, 그러면 짝수 번째 꼭짓점이 모두 나옵니다. 거울로 서로 옮겨지는 근은 길이가 같으므로 열 개가 모두 같은 길이입니다.
:::
