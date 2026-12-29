---
title: H₃형 반사 근계
title_en: The Reflection Root System of Type H₃
aliases: [H3 근계, H3형 근계, 30개의 근, 정이십면체의 거울, 정이십면체의 모서리의 중점, root system H3, root system of type H3, icosahedral root system, icosidodecahedron]
kind: theorem
field: group-theory
msc: ["20F55", "17B22", "51F15"]
level: undergrad
summary: "H₄형 반사 근계에서 첫째 좌표가 0인 근 30개만 모으면 3차원 공간의 반사 근계가 된다. 단순근은 H₄의 앞의 세 단순근이고, 단순 반사의 곱의 위수는 5, 3, 2이다. 근은 정이십면체의 모서리의 중점 방향이고, 근의 반사는 모두 정이십면체의 꼭짓점 열두 개를 자기 자신으로 옮긴다."
requires: [root-system-h4, reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, dihedral-reflection-root-systems, root-system, icosahedral-rotation-group, orthogonal-map, standard-inner-product, standard-basis, parity-of-a-permutation, dimension-of-subspace]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.6절 Theorem p.12, Table 3 의 H_3 p.13; 2.12절 Proposition 뒤의 문단 p.16"
    checked: original
    note: "Table 3 의 H_3 은 표가 차례로 5, 3 인 사슬이고, (3)의 위수와 번호까지 맞는다. 출처는 H_3 과 H_4 의 근은 다른 책을 보라고 한다. 이 항목의 벡터와 증명은 출처를 따른 것이 아니다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "5.4.1절 Noncrystallographic Root Poset, 첫 문단 p.147"
    checked: original
    note: "출처는 H_3 을 정십이면체와 정이십면체의 대칭의 군이라고 괄호 안에 적는다. (4)는 그 가운데 근의 반사들이 정이십면체의 꼭짓점의 집합을 보존한다는 쪽이고, 직접 셈해 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\gamma = \tfrac{1 + \sqrt{5}}{2}$, $\Phi(\mathrm{H}_4)$와 그 단순근 $\alpha_1, \alpha_2, \alpha_3$은 [[root-system-h4|H₄형 반사 근계]]의 것이다. 반사 근계와 계수는 [[reflection-root-system|반사 근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 단순계와 양근은 [[simple-system-of-a-reflection-root-system|단순계와 양근]], $s_\alpha$는 [[root-system|근계]]의 것이다. $\mathbb{R}^3$과 $\mathbb{R}^4$에는 [[standard-inner-product|표준내적]]을 준다. $X_I \subseteq \mathbb{R}^3$은 [[icosahedral-rotation-group|정이십면체 회전군]]의 열두 점, 곧 $(0, \pm 1, \pm\gamma)$, $(\pm\gamma, 0, \pm 1)$, $(\pm 1, \pm\gamma, 0)$의 집합이다.

$F = \{x \in \mathbb{R}^4 : x_1 = 0\}$이라 하고
$$
\Phi(\mathrm{H}_3) = \{x \in \Phi(\mathrm{H}_4) : x_1 = 0\}
$$
으로 둔다. 다음이 성립한다. $\Phi = \Phi(\mathrm{H}_3)$으로 쓴다.

1. (**반사 근계**) $\Phi$는 $\mathbb{R}^4$ 안의, 또 내적공간 $F$ 안의 계수가 $3$인 반사 근계이다. 원소는 다음 $30$개이고 모두 단위벡터이다.
   - $\pm e_2, \pm e_3, \pm e_4$, $6$개
   - 부호를 마음대로 고른 $\tfrac{1}{2}(0, \pm 1, \pm(\gamma - 1), \pm\gamma)$, $\tfrac{1}{2}(0, \pm\gamma, \pm 1, \pm(\gamma - 1))$, $\tfrac{1}{2}(0, \pm(\gamma - 1), \pm\gamma, \pm 1)$, $24$개
2. (**단순계**) $\{\alpha_1, \alpha_2, \alpha_3\}$은 $\Phi$의 단순계이다. 양근은 $15$개이고, 정확히 $x_4 > 0$인 근과 $-e_2$, $-e_3$이다.
3. (**위수와 궤도**) $s_i = s_{\alpha_i}$라 하자. $s_1s_2$, $s_2s_3$, $s_1s_3$의 위수는 차례로 $5$, $3$, $2$이다. 모든 $\alpha, \beta \in \Phi$에 대하여 $w(\alpha) = \beta$인 $w \in W(\Phi)$가 있다.
4. (**정이십면체**) $\Psi = \{(x_2, x_3, x_4) : x \in \Phi\}$는 $\mathbb{R}^3$ 안의 계수가 $3$인 반사 근계이고
   $$
   \begin{aligned}
   \Psi = \Bigl\{\frac{p + q}{2\gamma} :{} &p, q \in X_I, \\
   &\langle p, q \rangle = \gamma\Bigr\}
   \end{aligned}
   $$
   이다. 모든 $w \in W(\Psi)$에서 $w(X_I) = X_I$이다.
:::

:::english
Let $\gamma=\frac{1+\sqrt5}2$, let $\alpha_1,\alpha_2,\alpha_3$ be the first three simple roots of $\Phi(\mathrm H_4)$, let $F=\{x\in\mathbb R^4:x_1=0\}$, and let $X_I\subseteq\mathbb R^3$ be the set of the twelve points $(0,\pm1,\pm\gamma)$, $(\pm\gamma,0,\pm1)$, $(\pm1,\pm\gamma,0)$. Put $\Phi=\Phi(\mathrm H_3)=\{x\in\Phi(\mathrm H_4):x_1=0\}$.

1. $\Phi$ is a **reflection root system** of rank $3$ in $\mathbb R^4$, and also in the inner product space $F$. It consists of the following $30$ unit vectors: the six vectors $\pm e_2,\pm e_3,\pm e_4$, and the $24$ vectors $\frac12(0,\pm1,\pm(\gamma-1),\pm\gamma)$, $\frac12(0,\pm\gamma,\pm1,\pm(\gamma-1))$, $\frac12(0,\pm(\gamma-1),\pm\gamma,\pm1)$ with arbitrary signs.
2. $\{\alpha_1,\alpha_2,\alpha_3\}$ is a simple system of $\Phi$. There are $15$ positive roots, namely the roots with $x_4>0$ and $-e_2$, $-e_3$.
3. Let $s_i=s_{\alpha_i}$. The orders of $s_1s_2$, $s_2s_3$, $s_1s_3$ are $5$, $3$, $2$. For all $\alpha,\beta\in\Phi$ there is $w\in W(\Phi)$ with $w(\alpha)=\beta$.
4. $\Psi=\{(x_2,x_3,x_4):x\in\Phi\}$ is a reflection root system of rank $3$ in $\mathbb R^3$, and $\Psi=\{\frac{p+q}{2\gamma}:p,q\in X_I,\ \langle p,q\rangle=\gamma\}$. Moreover $w(X_I)=X_I$ for every $w\in W(\Psi)$.
:::

## 직관

정이십면체를 반으로 접듯이 자르는 거울을 찾아봅시다. 모서리 하나를 골라 그 모서리를 수직으로 이등분하는 평면을 세우면, 모서리의 두 끝이 서로의 상이 되고, 나머지 꼭짓점은 짝을 지어 맞바뀌거나 평면 위에 있어 그대로입니다. 또 중심과 그 모서리를 지나는 평면도 거울입니다. 모서리는 $30$개이고 마주 보는 모서리는 같은 거울을 주므로, 거울은 $15$장입니다.

거울마다 수직인 단위벡터를 앞뒤로 세우면 $30$개입니다. (4)는 이 $30$개가 모서리의 중점을 중심에서 바라본 방향과 같은 집합이라고 말합니다. 어떤 모서리를 지나는 거울에 수직인 방향도 다른 모서리의 중점을 향합니다.

4차원의 $\mathrm{H}_4$에서 $\mathrm{H}_3$을 얻는 방법은 [[exceptional-root-systems|예외형 근계]]에서 $\mathrm{E}_8$로부터 $\mathrm{E}_7$을 얻은 것과 같습니다. 사슬의 끝에 있는 단순근 하나를 떼고, 나머지 단순근이 생성하는 부분공간 안의 근만 모읍니다. 새로 확인할 것은 거의 없습니다.

## 증명

:::idea
(1)–(3)은 $\mathrm{H}_4$형의 결과를 $x_1 = 0$으로 제한한 것입니다. (4)는 이웃한 두 꼭짓점의 합을 꼴마다 셈하고, 단순근 세 개의 반사가 열두 점을 보존하는지만 보면 됩니다.
:::

:::hint
네 자리의 짝치환 가운데 $1$을 고정하는 것은 셋입니다.
:::

:::hint
$X_I$는 좌표의 부호를 마음대로 바꾸어도, 좌표를 한 칸씩 돌려도 그대로입니다. 그래서 (4)의 두 점의 짝은 두 가지 꼴만 보면 됩니다.
:::

:::proof
**(1)** 반사 근계의 (4)의 (i)에 의해 $\Phi = \Phi(\mathrm{H}_4) \cap F$는 $\mathbb{R}^4$ 안의 반사 근계이고, $F$ 안의 반사 근계이기도 하다. $\Phi(\mathrm{H}_4)$의 원소의 세 꼴에서 $x_1 = 0$인 것을 고르자. $\pm e_i$ 가운데서는 $i = 2, 3, 4$인 $6$개이고, $\tfrac{1}{2}(\pm 1, \pm 1, \pm 1, \pm 1)$ 가운데는 없다. 나머지 꼴에서는 $0$이 첫째 자리에 놓이는 것, 곧 짝치환 $\sigma$가 $\sigma(1) = 1$인 것이다. $\{1, 2, 3, 4\}$의 치환 가운데 $1$을 고정하는 것은 여섯이고, 그 가운데 짝치환은 항등치환과 $(2\ 3\ 4)$, $(2\ 4\ 3)$이며 나머지 셋은 호환이다([[parity-of-a-permutation|치환의 홀짝]]의 (3)). 이 셋이 뒤의 세 자리에 $1, \gamma - 1, \gamma$를 늘어놓은 것은 차례로 $(1, \gamma - 1, \gamma)$, $(\gamma, 1, \gamma - 1)$, $(\gamma - 1, \gamma, 1)$이고, 부호가 $2^3$가지이므로 $24$개이다. $e_2, e_3, e_4 \in \Phi$이고 $\Phi \subseteq F$이므로 $\operatorname{span} \Phi = F$이고 계수는 $3$이다.

**(2)** $\alpha_1, \alpha_2, \alpha_3$은 일차독립이고 $F$에 속하며 $\dim F = 3$이므로 $\operatorname{span}\{\alpha_1, \alpha_2, \alpha_3\} = F$이다([[dimension-of-subspace|부분공간의 차원]]의 (3)). 단순계와 양근의 (6)에 의해 $\{\alpha_1, \alpha_2, \alpha_3\}$은 $\Phi$의 단순계이고, 그 양근은 $\Phi(\mathrm{H}_4)$의 양근 가운데 $F$에 속하는 것이다. H₄형 반사 근계의 (2)에 의해 이것은 $x_1 = 0$이고 $x_4 > 0$인 근과 $-e_2$, $-e_3$이다. $\Phi$의 근은 양근과 그 부호를 바꾼 것이므로 양근은 $15$개이다.

**(3)** 위수는 H₄형 반사 근계의 (3)에 있다. $\alpha_2 = s_1s_2s_1s_2(\alpha_1)$이고 $\alpha_3 = s_2s_3(\alpha_2)$이므로(그 항목의 (4)) $\alpha_2$와 $\alpha_3$은 $W(\Phi)$의 원소로 $\alpha_1$을 옮긴 것이다. (2)와 [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (2)에 의해 모든 근은 어떤 $\alpha_i$를 $W(\Phi)$의 원소로 옮긴 것이므로 $\alpha_1$을 옮긴 것이다. $\alpha = w_1(\alpha_1)$, $\beta = w_2(\alpha_1)$이면 $w = w_2w_1^{-1}$로 둔다.

**(4)** $(0, x_2, x_3, x_4)$를 $(x_2, x_3, x_4)$로 보내는 함수 $T : F \to \mathbb{R}^3$은 내적을 보존하는 선형사상이므로 직교사상이다. (1)과 반사 근계의 (4)의 (iii)에 의해 $\Psi = T(\Phi)$는 $\mathbb{R}^3$ 안의 반사 근계이고, $T$가 전사이므로 계수는 $3$이다.

*이웃한 두 점의 합.* $a, b, c, d$는 $1$이나 $-1$이라 하자. $X_I$의 점을 $(0, a, b\gamma)$ 꼴, $(b\gamma, 0, a)$ 꼴, $(a, b\gamma, 0)$ 꼴로 나눈다. 좌표를 한 칸씩 돌리면 첫째 꼴은 둘째 꼴로, 둘째 꼴은 셋째 꼴로, 셋째 꼴은 첫째 꼴로 옮겨지고 내적은 그대로이다. 그러므로 $p$와 $q$가 같은 꼴이면 둘 다 첫째 꼴, 다른 꼴이면 하나는 첫째 꼴이고 다른 하나는 셋째 꼴이라고 한 뒤, 나온 결과를 돌리면 된다.

- $p = (0, a, b\gamma)$, $q = (0, c, d\gamma)$이면 $\langle p, q \rangle = ac + bd\gamma^2$이다. $ac$, $bd$는 $1$이나 $-1$이고 $\gamma^2 = \gamma + 1$이므로, 이 값이 $\gamma$인 것은 $bd = 1$이고 $ac = -1$일 때뿐이다. 이때 $p + q = (0, 0, 2b\gamma)$이고 $\frac{p + q}{2\gamma} = (0, 0, b)$이다.
- $p = (0, a, b\gamma)$, $q = (c, d\gamma, 0)$이면 $\langle p, q \rangle = ad\gamma$이고, 이 값이 $\gamma$인 것은 $a = d$일 때이다. 이때 $1 = \gamma(\gamma - 1)$이고 $1 + \gamma = \gamma^2$이므로
  $$
  \begin{aligned}
  p + q &= (c, a(1 + \gamma), b\gamma) \\
  &= \gamma\bigl(c(\gamma - 1), a\gamma, b\bigr)
  \end{aligned}
  $$
  이고 $\frac{p + q}{2\gamma} = \tfrac{1}{2}(c(\gamma - 1), a\gamma, b)$이다.

첫째 경우와 그것을 돌린 것은 $\mathbb{R}^3$의 표준기저의 벡터와 그 부호를 바꾼 것 $6$개이고, 둘째 경우와 그것을 돌린 것은 부호를 마음대로 고른 $\tfrac{1}{2}(\pm(\gamma - 1), \pm\gamma, \pm 1)$, $\tfrac{1}{2}(\pm 1, \pm(\gamma - 1), \pm\gamma)$, $\tfrac{1}{2}(\pm\gamma, \pm 1, \pm(\gamma - 1))$이다. (1)에 의해 이것이 $\Psi$ 전체이다.

*열두 점의 보존.* $r_i = T(\alpha_i)$라 하면 $r_1 = (-1, 0, 0)$, $r_2 = \tfrac{1}{2}(\gamma, 1, \gamma - 1)$, $r_3 = (0, -1, 0)$이다. $s_{r_1}$과 $s_{r_3}$은 좌표 하나의 부호를 바꾸므로 $X_I$를 $X_I$로 보낸다. $2r_2 = (\gamma, 1, \gamma - 1)$이고 $s_{r_2}(p) = p - \tfrac{1}{2}\langle p, 2r_2 \rangle\,2r_2$이므로
$$
\begin{aligned}
(0, 1, \gamma) &\text{은 } (-\gamma, 0, 1)\text{로}, \\
(1, \gamma, 0) &\text{은 } (-\gamma, 0, -1)\text{로}, \\
(\gamma, 0, 1) &\text{은 } (-1, -\gamma, 0)\text{으로}, \\
(\gamma, 0, -1) &\text{은 } (0, -1, -\gamma)\text{로}
\end{aligned}
$$
간다. $\langle p, 2r_2 \rangle$가 차례로 $2, 2\gamma, 2\gamma, 2$이기 때문이다. 또 $(0, 1, -\gamma)$와 $(1, -\gamma, 0)$은 $2r_2$와 직교하므로 그대로이다. $X_I$는 이 여섯 점과 그 부호를 바꾼 것이므로 $s_{r_2}(X_I) \subseteq X_I$이다. $s_{r_i}$는 단사이고 $X_I$는 유한집합이므로 $s_{r_i}(X_I) = X_I$이다.

$T(\alpha_1), T(\alpha_2), T(\alpha_3)$은 단순계와 양근의 (5)에 의해 $\Psi$의 단순계이므로, 단순 반사가 생성하는 반사군의 (3)에 의해 $W(\Psi)$의 모든 원소는 $s_{r_1}, s_{r_2}, s_{r_3}$ 몇 개의 곱이다. 따라서 모든 $w \in W(\Psi)$에서 $w(X_I) = X_I$이다.
:::

## 예시와 반례

:::example[근 하나에서 본 나머지 근]
$e_4$와의 내적은 넷째 좌표입니다. $\pm e_4$에서 $\pm 1$, $\pm e_2$, $\pm e_3$에서 $0$이고, 나머지 $24$개에서는 $\pm\tfrac{1}{2}\gamma$, $\pm\tfrac{1}{2}(\gamma - 1)$, $\pm\tfrac{1}{2}$이 부호마다 $4$개씩입니다. 그러므로 $e_4$와 직교하는 근은 $4$개뿐이고, 그 넷은 서로 직교하는 두 쌍입니다.
:::

:::example[평면 안의 근]
$\operatorname{span}\{\alpha_2, \alpha_3\}$ 안의 근은 [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (3)에 의해 $s_2s_3$의 위수의 두 배인 $6$개입니다. $\pm\alpha_2$, $\pm\alpha_3$과 $\pm(\alpha_2 + \alpha_3)$이고, $\alpha_2 + \alpha_3 = \tfrac{1}{2}(0, \gamma, -1, \gamma - 1)$입니다. 정이십면체의 말로는 면 하나의 중심을 지나는 축에 수직인 평면이고, 그 축을 품은 거울 세 장이 이 여섯 벡터에 대응합니다.
:::

:::counterexample[자리를 돌리지 않고 모은 근]
$\pm e_2, \pm e_3, \pm e_4$와 $\tfrac{1}{2}(0, \pm 1, \pm(\gamma - 1), \pm\gamma)$의 $14$개만 모으면 반사 근계가 아닙니다. $x = \tfrac{1}{2}(0, 1, \gamma - 1, \gamma)$이면 $2\langle e_3, x \rangle = \gamma - 1$이므로
$$
\begin{aligned}
s_x(e_3) &= e_3 - (\gamma - 1)x \\
&= \tfrac{1}{2}(0, -(\gamma - 1), \gamma, -1)
\end{aligned}
$$
입니다. 자리가 한 칸 돌아간 벡터가 저절로 나옵니다.
:::

## 확인 질문

:::check[$\tfrac{1}{2}(0, 1, \gamma - 1, -\gamma)$는 양근인가, 음근인가?]
음근입니다. (2)에서 양근은 넷째 좌표가 양수인 근과 $-e_2$, $-e_3$인데, 이 근의 넷째 좌표는 음수입니다. 부호를 바꾼 $\tfrac{1}{2}(0, -1, -(\gamma - 1), \gamma)$가 양근입니다.
:::

:::check[$X_I$의 한 점 $p = (0, 1, \gamma)$를 그대로 두는 근의 반사는 몇 개인가?]
다섯입니다. 반사 $s_r$이 $p$를 그대로 두는 것은 $r \perp p$일 때이므로 $b + \gamma c = 0$인 $r = (a, b, c) \in \Psi$를 찾습니다. $\pm(1, 0, 0)$과, $|b| = \gamma|c|$이고 $b$, $c$의 부호가 반대인 $\tfrac{1}{2}(\pm\gamma, 1, -(\gamma - 1))$, $\tfrac{1}{2}(\pm(\gamma - 1), \gamma, -1)$과 그 부호를 바꾼 것입니다. 모두 $10$개이고 $r$과 $-r$은 같은 반사를 주므로 거울은 다섯 장입니다. 꼭짓점 하나에 모인 다섯 모서리가 저마다 거울 하나에 들어 있습니다.
:::
