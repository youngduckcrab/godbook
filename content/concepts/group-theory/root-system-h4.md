---
title: H₄형 반사 근계
title_en: The Reflection Root System of Type H₄
aliases: [H4 근계, H4형 근계, 120개의 근, 정600포체의 꼭짓점, 황금비로 적은 근계, root system H4, root system of type H4, icosian root system, vertices of the 600-cell]
kind: theorem
field: group-theory
msc: ["20F55", "17B22", "51F15"]
level: undergrad
summary: "황금비를 써서 4차원 공간의 단위벡터 120개를 적으면 반사 근계가 된다. 단순근 네 개와 모든 근의 계수를 구하는 식을 적고, 단순 반사의 곱의 위수가 5, 3, 3이고 나머지는 2임을 보인다. 군은 120개의 근을 서로 옮기며, 이 배치는 길이를 바꾸어도 근계가 되지 않는다."
requires: [reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, angles-between-simple-roots, dihedral-reflection-root-systems, root-system, standard-inner-product, standard-basis, square-root-exists, rational-and-irrational-numbers, irrationality-of-square-root-of-nonsquare, even-and-odd, parity-of-a-permutation, alternating-group, inverse-cosine, trigonometric-values-and-pi-estimates, order-of-an-element, linear-independence]
proof: full
sources:
  - ref: geck-malle-reflection-groups
    loc: "2.6절 Theorem p.12, Table 3 의 H_4 p.13; 2.10절 Table 4 앞의 문단 p.15; 2.12절 Proposition 뒤의 문단 p.16"
    checked: original
    note: "Table 3 의 H_4 는 표가 차례로 5, 3, 3 인 사슬이고, (3)의 위수와 번호까지 맞는다. 출처는 2.10 에서 H_4 를 바일 군이 아닌 것으로 꼽고, 2.12 뒤에서 H_3 과 H_4 의 근은 다른 책을 보라고 한다. 이 항목의 벡터와 증명은 출처를 따른 것이 아니다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, 1.21, p.19"
    checked: original
    note: "출처는 H_4 형의 군을 E_8 형 바일 군의 부분군으로, 가환인 두 단순 반사의 곱 네 개가 생성하는 것으로 소개한다. 이 항목은 E_8 을 거치지 않고 4차원 공간에 근을 바로 적는다."
  - ref: martelli-coxeter-polyhedra
    loc: "5.6.1 Regular polyhedra, p.29–30"
    checked: original
    note: "출처는 정600포체를 단위 사원수 가운데 binary icosahedral group 의 볼록 껍질로 정하고, 꼭짓점이 120 개라고 적는다. 꼭짓점의 개수가 (1)의 근의 개수와 같다. 출처는 좌표를 적지 않는다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2.1절 Addendum — Crystallography, 끝에서 둘째 문단, p.19"
    checked: original
    note: "출처는 표 5 가 있는 I₂(5)의 근계를 길이를 바꾸어 결정학적으로 만들 수 없다고 적는다. 반례 '근의 길이를 바꾸어 근계로 만들기'와 같은 까닭이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 푸앵카레 다항식의 등식과 앞 주 소행렬식, 위수의 곱을 다시 계산했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반사 근계와 계수는 [[reflection-root-system|반사 근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 단순계와 양근 $\Phi^+$, 근의 계수는 [[simple-system-of-a-reflection-root-system|단순계와 양근]], $s_\alpha$는 [[root-system|근계]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다. $\mathbb{R}^4$에는 [[standard-inner-product|표준내적]]을 주고 $e_1, \dots, e_4$는 [[standard-basis|표준기저]]이다. 짝치환은 [[parity-of-a-permutation|치환의 홀짝]]의 것이다.
$$
\gamma = \frac{1 + \sqrt{5}}{2}
$$
로 둔다. $\gamma^2 = \gamma + 1$이고 $\gamma(\gamma - 1) = 1$이며 $0 < \gamma - 1 < 1 < \gamma < 2$이다.

**$120$개의 벡터.** $\mathbb{R}^4$의 다음 벡터 전체의 집합을 $\Phi(\mathrm{H}_4)$로 쓴다.

- (가) $\pm e_i$($1 \le i \le 4$)
- (나) $\tfrac{1}{2}(\pm 1, \pm 1, \pm 1, \pm 1)$. 부호는 자리마다 마음대로 고른다.
- (다) $\tfrac{1}{2}(0, \pm 1, \pm(\gamma - 1), \pm\gamma)$의 네 좌표의 자리를 짝치환으로 바꾼 것. 곧 $\{1, 2, 3, 4\}$의 짝치환 $\sigma$와 $\eta_2, \eta_3, \eta_4 \in \{1, -1\}$에 대하여
  $$
  \begin{aligned}
  x_{\sigma(1)} &= 0, \\
  x_{\sigma(2)} &= \tfrac{1}{2}\eta_2, \\
  x_{\sigma(3)} &= \tfrac{1}{2}\eta_3(\gamma - 1), \\
  x_{\sigma(4)} &= \tfrac{1}{2}\eta_4\gamma
  \end{aligned}
  $$
  인 벡터 $x$이다.

다음이 성립한다. $\Phi = \Phi(\mathrm{H}_4)$로 쓴다.

1. (**반사 근계**) $\Phi$는 $\mathbb{R}^4$ 안의 계수가 $4$인 반사 근계이고 원소는 모두 단위벡터이다. (가)는 $8$개, (나)는 $16$개, (다)는 $96$개이고, 겹치는 것이 없으므로 $|\Phi| = 120$이다.
2. (**단순계**) 네 벡터
   $$
   \begin{aligned}
   \alpha_1 &= -e_2, \\
   \alpha_2 &= \tfrac{1}{2}(0, \gamma, 1, \gamma - 1), \\
   \alpha_3 &= -e_3, \\
   \alpha_4 &= \tfrac{1}{2}(\gamma - 1, 0, 1, -\gamma)
   \end{aligned}
   $$
   은 $\Phi$의 단순계를 이룬다. $x \in \mathbb{R}^4$이고 $A = \gamma^2x_1 + x_4$로 두면 $x = c_1\alpha_1 + c_2\alpha_2 + c_3\alpha_3 + c_4\alpha_4$인 실수는
   $$
   \begin{aligned}
   c_1 &= \gamma^2A - x_2, \\
   c_2 &= 2\gamma A, \\
   c_3 &= \gamma A + \gamma x_1 - x_3, \\
   c_4 &= 2\gamma x_1
   \end{aligned}
   $$
   이다. 양근은 $60$개이고, 정확히 다음 근이다: $x_1 > 0$인 근, $x_1 = 0$이고 $x_4 > 0$인 근, $-e_2$, $-e_3$.
3. (**내적과 위수**) $s_i = s_{\alpha_i}$라 하자. $\langle \alpha_1, \alpha_2 \rangle = -\tfrac{1}{2}\gamma$, $\langle \alpha_2, \alpha_3 \rangle = \langle \alpha_3, \alpha_4 \rangle = -\tfrac{1}{2}$이고, $|i - j| \ge 2$이면 $\langle \alpha_i, \alpha_j \rangle = 0$이다. $W(\Phi)$에서 $s_1s_2$의 위수는 $5$, $s_2s_3$과 $s_3s_4$의 위수는 $3$이고, $|i - j| \ge 2$이면 $s_is_j$의 위수는 $2$이다.
4. (**근은 한 궤도이다**) $s_1s_2s_1s_2(\alpha_1) = \alpha_2$, $s_2s_3(\alpha_2) = \alpha_3$, $s_3s_4(\alpha_3) = \alpha_4$이다. 모든 $\alpha, \beta \in \Phi$에 대하여 $w(\alpha) = \beta$인 $w \in W(\Phi)$가 있다.
:::

:::english
Let $\gamma=\frac{1+\sqrt5}2$, so that $\gamma^2=\gamma+1$, $\gamma(\gamma-1)=1$ and $0<\gamma-1<1<\gamma<2$. Let $\Phi=\Phi(\mathrm H_4)\subseteq\mathbb R^4$ be the set of the following vectors: (a) $\pm e_i$; (b) $\frac12(\pm1,\pm1,\pm1,\pm1)$ with arbitrary signs; (c) the vectors obtained from $\frac12(0,\pm1,\pm(\gamma-1),\pm\gamma)$, with arbitrary signs, by an even permutation of the four coordinates.

1. $\Phi$ is a **reflection root system** of rank $4$ in $\mathbb R^4$ consisting of unit vectors. The families (a), (b), (c) are disjoint and have $8$, $16$ and $96$ elements, so $|\Phi|=120$.
2. The vectors $\alpha_1=-e_2$, $\alpha_2=\frac12(0,\gamma,1,\gamma-1)$, $\alpha_3=-e_3$, $\alpha_4=\frac12(\gamma-1,0,1,-\gamma)$ form a simple system of $\Phi$. For $x\in\mathbb R^4$ and $A=\gamma^2x_1+x_4$, the real numbers with $x=\sum c_i\alpha_i$ are $c_1=\gamma^2A-x_2$, $c_2=2\gamma A$, $c_3=\gamma A+\gamma x_1-x_3$, $c_4=2\gamma x_1$. There are $60$ positive roots, namely the roots with $x_1>0$, the roots with $x_1=0$ and $x_4>0$, and $-e_2$, $-e_3$.
3. Let $s_i=s_{\alpha_i}$. Then $\langle\alpha_1,\alpha_2\rangle=-\frac12\gamma$, $\langle\alpha_2,\alpha_3\rangle=\langle\alpha_3,\alpha_4\rangle=-\frac12$, and $\langle\alpha_i,\alpha_j\rangle=0$ if $|i-j|\ge2$. In $W(\Phi)$ the order of $s_1s_2$ is $5$, the orders of $s_2s_3$ and $s_3s_4$ are $3$, and $s_is_j$ has order $2$ if $|i-j|\ge2$.
4. $s_1s_2s_1s_2(\alpha_1)=\alpha_2$, $s_2s_3(\alpha_2)=\alpha_3$ and $s_3s_4(\alpha_3)=\alpha_4$. For all $\alpha,\beta\in\Phi$ there is $w\in W(\Phi)$ with $w(\alpha)=\beta$.
:::

## 직관

벡터 $120$개가 서로의 거울에 비쳐도 다시 그 $120$개라는 것을 짝마다 확인하려면 만 번이 넘게 셈해야 합니다. [[exceptional-root-systems|예외형 근계]]에서 쓴 요령이 여기서도 통합니다. 덧셈으로 닫힌 점들의 모임을 먼저 놓고, 그 안에서 길이가 $1$인 벡터를 모두 모으는 것입니다. 거울에 비추는 일은 근의 몇 배를 빼는 일이므로, 그 '몇 배'가 허락된 수이기만 하면 모임을 벗어나지 않습니다.

이번에 허락된 수는 정수가 아니라 $a + b\gamma$($a, b$는 정수) 꼴의 수입니다. 정수에 짝수와 홀수가 있듯이, 이 수들도 $a$와 $b$의 홀짝에 따라 $0$, $1$, $\gamma$, $\gamma - 1$ 네 무리로 나뉩니다. 벡터를 $2$배 한 뒤 좌표마다 무리의 이름만 적으면 네 글자짜리 암호가 됩니다. 허락된 암호는 네 글자가 모두 같은 것과, $0, 1, \gamma - 1, \gamma$를 짝치환으로 뒤섞은 것뿐입니다. 짝치환이라는 까다로운 조건은 이 암호들이 덧셈으로 닫히기 때문에 나옵니다.

단순근 네 개의 이웃한 내적은 $-\tfrac{1}{2}\gamma, -\tfrac{1}{2}, -\tfrac{1}{2}$입니다. $\cos(\pi/5)$가 $\gamma$의 반이므로([[label-five-inequality|표가 5 인 변의 부등식]]) 첫 두 거울이 이루는 각은 $\pi/5$입니다. 그래서 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]]의 목록에 있는 $\mathrm{H}_4$의 번호와 그대로 맞습니다.

## 증명

:::idea
$2x$의 좌표가 $a + b\gamma$ 꼴이고 홀짝의 모양이 정해진 벡터의 모임 $L$을 놓으면, $\Phi$는 $L$의 단위벡터 전체입니다. 그러면 반사로 닫힌다는 것은 내적의 두 배가 $a + b\gamma$ 꼴이라는 것으로 줄어듭니다. 단순계는 계수의 식을 구해 부호를 보면 됩니다.
:::

:::hint
$(a + b\gamma)^2 = (a^2 + b^2) + (2ab + b^2)\gamma$입니다. 이런 수 네 개의 합이 $4$이면 두 등식이 나옵니다.
:::

:::hint
(2)에서 (가)가 아닌 근은 $2x$의 좌표의 절댓값이 모두 $\gamma$ 이하입니다. $2x$의 첫째 좌표가 $\gamma - 1$이면 $2A$는 얼마 이상일까요?
:::

:::hint
$s_1s_2$의 위수는 평면 $\operatorname{span}\{\alpha_1, \alpha_2\}$ 안의 근을 세면 나옵니다.
:::

:::proof
$2^2 < 5 < 3^2$이므로 $2 < \sqrt{5} < 3$이고([[square-root-exists|제곱근의 존재]]의 (2)) $\tfrac{3}{2} < \gamma < 2$이다. $\gamma^2 = \tfrac{1}{4}(6 + 2\sqrt{5}) = \gamma + 1$이고 $\gamma(\gamma - 1) = \gamma^2 - \gamma = 1$이다. 또 $(\gamma - 1)^2 = 2 - \gamma$이다.

**수의 모임 $R$.** $R = \{a + b\gamma : a, b \in \mathbb{Z}\}$라 하자. $\gamma^2 = \gamma + 1$이므로
$$
\begin{aligned}
&(a + b\gamma)(c + d\gamma) \\
&\quad = (ac + bd) + (ad + bc + bd)\gamma
\end{aligned}
$$
이고, $R$은 덧셈, 뺄셈, 곱셈으로 닫혀 있다. $a + b\gamma = a' + b'\gamma$($a, b, a', b' \in \mathbb{Z}$)이면 $a = a'$, $b = b'$이다. $b \ne b'$이라면 $\gamma$가, 따라서 $\sqrt{5} = 2\gamma - 1$이 유리수가 되는데, $5$는 제곱수가 아니므로 $\sqrt{5}$는 무리수이기 때문이다([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)).

$2R = \{2p : p \in R\}$이라 하고, $p - q \in 2R$일 때 $p \equiv q$로 쓴다. $p = a + b\gamma$에서 $a$와 $b$는 하나로 정해지므로, $p \equiv q$인 것은 두 수의 $a$끼리와 $b$끼리의 홀짝이 같을 때이다. 따라서 $R$의 모든 원소는 $0, 1, \gamma, \gamma - 1$ 가운데 정확히 하나와 $\equiv$이고, 이것을 그 원소의 **무리**라 하자. $a$, $b$의 홀짝은 차례로 (짝, 짝), (홀, 짝), (짝, 홀), (홀, 홀)이다. $2R$의 원소에 $R$의 원소를 곱한 것은 $2R$에 속하므로 $\equiv$은 덧셈, 뺄셈, 곱셈과 맞는다. 특히 $-p \equiv p$이고
$$
\begin{aligned}
\gamma \cdot \gamma &= \gamma + 1 \equiv \gamma - 1, \\
\gamma(\gamma - 1) &= 1, \\
(\gamma - 1)^2 &= 2 - \gamma \equiv \gamma
\end{aligned}
$$
이며, $1, \gamma, \gamma - 1$ 가운데 서로 다른 둘의 합은 나머지 하나와 $\equiv$이다.

**벡터의 모임 $L$.** $a = (1, 1, 1, 1)$, $b = (0, 1, \gamma - 1, \gamma)$라 하자. 좌표가 모두 $R$에 속하는 $y \in \mathbb{R}^4$ 가운데, 어떤 $\lambda, \mu \in R$에서 모든 좌표가 $y_j \equiv \lambda + \mu b_j$인 것 전체의 집합을 $L'$이라 하고 $L = \{\tfrac{1}{2}y : y \in L'\}$로 둔다. $L'$은 뺄셈으로 닫혀 있고, $p \in R$, $y \in L'$이면 $py \in L'$이다. $L$도 그러하다.

$x, z \in L$이면 $2\langle x, z \rangle \in R$이다. $2x = \lambda a + \mu b + 2u$, $2z = \lambda'a + \mu'b + 2u'$($\lambda, \mu, \lambda', \mu' \in R$이고 $u$, $u'$의 좌표는 $R$에 속한다)로 쓰자. $\langle a, a \rangle = 4$, $\langle a, b \rangle = 1 + (\gamma - 1) + \gamma = 2\gamma$, $\langle b, b \rangle = 1 + (2 - \gamma) + (\gamma + 1) = 4$는 모두 $2R$에 속하고, $\langle a, u' \rangle$, $\langle b, u' \rangle$, $\langle a, u \rangle$, $\langle b, u \rangle$, $\langle u, u' \rangle$은 $R$에 속하므로 $\langle 2x, 2z \rangle \in 2R$이다. $2\langle x, z \rangle$는 그 반이다.

**$L'$에 나오는 무리의 열.** $y \in L'$의 네 좌표의 무리를 늘어놓은 열은 $\lambda$와 $\mu$의 무리로 정해진다. 두 무리를 $0, 1, \gamma, \gamma - 1$에서 고르자. $\mu = 0$이면 네 좌표의 무리가 모두 $\lambda$이고, 나머지는 다음과 같다. 표에서만 $\delta = \gamma - 1$로 줄여 쓰고 쉼표를 뺀다.

| $\lambda$ | $\mu = 1$ | $\mu = \gamma$ | $\mu = \delta$ |
|---|---|---|---|
| $0$ | $0\,1\,\delta\,\gamma$ | $0\,\gamma\,1\,\delta$ | $0\,\delta\,\gamma\,1$ |
| $1$ | $1\,0\,\gamma\,\delta$ | $1\,\delta\,0\,\gamma$ | $1\,\gamma\,\delta\,0$ |
| $\gamma$ | $\gamma\,\delta\,1\,0$ | $\gamma\,0\,\delta\,1$ | $\gamma\,1\,0\,\delta$ |
| $\delta$ | $\delta\,\gamma\,0\,1$ | $\delta\,1\,\gamma\,0$ | $\delta\,0\,1\,\gamma$ |

이 열두 칸은 정확히, $0, 1, \gamma - 1, \gamma$를 짝치환으로 늘어놓은 것 전체이다. 첫 줄의 세 칸은 뒤의 세 자리를 돌린 것이고, 길이 $3$인 순환치환과 항등치환은 짝치환이다(치환의 홀짝의 (3)). $\lambda \ne 0$을 더하면 $0$과 $\lambda$가 맞바뀌고 나머지 두 무리도 맞바뀐다. 곧 두 쌍의 자리가 맞바뀌므로 다시 짝치환으로 늘어놓은 것이다(같은 항목의 (4)). 열두 칸은 $\lambda$(첫째 자리)와 $\mu$(둘째 자리와 첫째 자리의 차)가 다르므로 서로 다르고, 짝치환은 $12$개이므로([[alternating-group|교대군]]의 (5)) 이것이 전부이다.

**$\Phi$는 $L$의 단위벡터 전체이다.** (가)의 $2x$의 무리의 열은 $0, 0, 0, 0$, (나)는 $1, 1, 1, 1$이고, (다)는 $0, 1, \gamma - 1, \gamma$를 짝치환으로 늘어놓은 것이므로 모두 $L$에 속한다. (가)와 (나)는 단위벡터이고, (다)도
$$
\begin{aligned}
&\tfrac{1}{4}\bigl(1 + (\gamma - 1)^2 + \gamma^2\bigr) \\
&\quad = \tfrac{1}{4}(1 + 2 - \gamma + \gamma + 1) = 1
\end{aligned}
$$
이므로 단위벡터이다.

거꾸로 $x \in L$이 단위벡터이고 $y = 2x$, $y_j = a_j + b_j\gamma$($a_j, b_j \in \mathbb{Z}$)라 하자. $y_1^2 + \cdots + y_4^2 = 4$이고 $y_j^2 = (a_j^2 + b_j^2) + (2a_jb_j + b_j^2)\gamma$이므로
$$
\begin{aligned}
&\sum_{j=1}^{4} (a_j^2 + b_j^2) = 4, \\
&\sum_{j=1}^{4} (2a_jb_j + b_j^2) = 0
\end{aligned}
$$
이다. $y$의 무리의 열로 나누어 본다.

- 모두 $0$: $a_j$, $b_j$가 모두 짝수이므로, 첫째 식에서 이 여덟 수 가운데 하나만 $2$나 $-2$이고 나머지는 $0$이다. $b_j = \pm 2$이면 둘째 식의 왼쪽이 $4$가 되므로 $a_j = \pm 2$이고, $x$는 (가)의 것이다.
- 모두 $1$: $a_j$가 홀수이므로 $a_j^2 \ge 1$이고, 첫째 식에서 $a_j = \pm 1$, $b_j = 0$이다. $x$는 (나)의 것이다.
- 모두 $\gamma$: $b_j$가 홀수이므로 같은 까닭으로 $b_j = \pm 1$, $a_j = 0$이다. 둘째 식의 왼쪽이 $4$이므로 이런 $y$는 없다.
- 모두 $\gamma - 1$: $a_j$, $b_j$가 모두 홀수이므로 첫째 식의 왼쪽이 $8$ 이상이다. 이런 $y$는 없다.
- $0, 1, \gamma - 1, \gamma$를 짝치환으로 늘어놓은 것: 무리가 $0, 1, \gamma - 1, \gamma$인 자리에서 $a_j^2 + b_j^2$은 차례로 $0, 1, 2, 1$ 이상이고 이 네 수의 합이 $4$이므로 모두 등호가 성립한다. 따라서 무리가 $0$, $1$, $\gamma$인 자리의 좌표는 $0$, $\pm 1$, $\pm\gamma$이고, 무리가 $\gamma - 1$인 자리에서는 $a_j, b_j \in \{1, -1\}$이다. 둘째 식에서 $1 + (2a_jb_j + 1) = 0$이므로 $a_jb_j = -1$이고 이 좌표는 $\pm(\gamma - 1)$이다. $x$는 (다)의 것이다.

**(1)** (가)는 $8$개, (나)는 $2^4 = 16$개이다. $0 < \gamma - 1 < 1 < \gamma$이므로 (다)의 벡터에서 네 좌표의 절댓값은 서로 다르고, 어느 절댓값이 어느 자리에 있는지가 $\sigma$를, 좌표의 부호가 $\eta_2, \eta_3, \eta_4$를 정한다. 따라서 (다)는 $12 \cdot 2^3 = 96$개이다. $0$인 좌표가 (가)는 셋, (나)는 없고, (다)는 하나이므로 겹치지 않는다. 합은 $120$이다.

$\Phi$는 유한집합이고 $0 \notin \Phi$이다. $\alpha \in \Phi$이면 $-\alpha \in \Phi$이고, $c\alpha \in \Phi$이면 둘 다 단위벡터이므로 $c = \pm 1$이다. $\alpha, \beta \in \Phi$이면 $s_\alpha(\beta) = \beta - 2\langle \beta, \alpha \rangle\alpha$이고 $2\langle \beta, \alpha \rangle \in R$이므로 $s_\alpha(\beta) \in L$이다. $s_\alpha$는 직교사상이므로(근계의 (1)의 (i)) $s_\alpha(\beta)$는 단위벡터이고, 따라서 $\Phi$에 속한다. 반사 근계의 (1)에 의해 $\Phi$는 반사 근계이다. $e_1, \dots, e_4 \in \Phi$이므로 계수는 $4$이다.

**(2)** $2\alpha_2$와 $2\alpha_4$의 무리의 열 $0, \gamma, 1, \gamma - 1$과 $\gamma - 1, 0, 1, \gamma$는 표에 있으므로 $\alpha_2$, $\alpha_4$는 (다)의 벡터이다. $\alpha_1$, $\alpha_3$은 (가)의 벡터이다. $c_1\alpha_1 + \cdots + c_4\alpha_4 = x$를 좌표로 적으면
$$
\begin{aligned}
\tfrac{1}{2}(\gamma - 1)c_4 &= x_1, \\
-c_1 + \tfrac{1}{2}\gamma c_2 &= x_2, \\
\tfrac{1}{2}c_2 - c_3 + \tfrac{1}{2}c_4 &= x_3, \\
\tfrac{1}{2}(\gamma - 1)c_2 - \tfrac{1}{2}\gamma c_4 &= x_4
\end{aligned}
$$
이다. $(\gamma - 1)^{-1} = \gamma$이므로 첫째 식에서 $c_4 = 2\gamma x_1$이고, 넷째 식에서 $c_2 = \gamma(2x_4 + \gamma c_4) = 2\gamma(x_4 + \gamma^2x_1) = 2\gamma A$이다. 이제 둘째 식과 셋째 식에서 $c_1 = \gamma^2A - x_2$, $c_3 = \gamma A + \gamma x_1 - x_3$이다. 모든 $x$에서 해가 꼭 하나이므로 $\alpha_1, \dots, \alpha_4$는 일차독립이다.

$P$를 진술에서 양근이라 적은 근 전체의 집합이라 하자. $x \in \Phi$이면 $x$와 $-x$ 가운데 정확히 하나가 $P$에 속한다. $x_1 \ne 0$이거나 $x_4 \ne 0$이면 정의에서 분명하고, $x_1 = x_4 = 0$이면 $0$인 좌표가 둘 이상이므로 $x$는 (가)의 $\pm e_2$, $\pm e_3$ 가운데 하나이기 때문이다. 그러므로 $x \in P$이면 $c_1, \dots, c_4$가 모두 $0$ 이상임을 보이면, 네 벡터가 단순계이고 양근 전체가 $P$라는 것이 함께 나온다. 양근은 $120$의 반인 $60$개이다.

$x \in P$이고 $y = 2x$, $B = 2A = \gamma^2y_1 + y_4$라 하자. 그러면
$$
\begin{aligned}
2c_1 &= \gamma^2B - y_2, & c_2 &= \gamma B, \\
2c_3 &= \gamma B + \gamma y_1 - y_3, & c_4 &= \gamma y_1
\end{aligned}
$$
이다. $x = -e_2$이면 $c_1 = 1$이고 나머지는 $0$, $x = -e_3$이면 $c_3 = 1$이고 나머지는 $0$이다. $x = e_1$이나 $x = e_4$이면 $y_1, B \ge 0$이고 $y_2 = y_3 = 0$이므로 네 계수가 $0$ 이상이다. 남은 $x$는 (나)나 (다)의 벡터이므로 $y$의 좌표의 절댓값은 $0, \gamma - 1, 1, \gamma$ 가운데 하나이고 모두 $\gamma$ 이하이다.

*$y_1 > 0$일 때.* $c_4 > 0$이고 $y_1 \ge \gamma - 1$이다. $y_1 = \gamma - 1$이면 $\gamma^2y_1 = \gamma$이므로 $B = \gamma + y_4$이다. $y_4 = -\gamma$이면 $B = 0$이고, 아니면 $y_4 \ge -1$이므로 $B \ge \gamma - 1$이다. $y_1 \ge 1$이면 $B \ge \gamma^2 - \gamma = 1 > \gamma - 1$이다.

$B \ge \gamma - 1$이면 $c_2 > 0$이고
$$
\begin{aligned}
2c_1 &\ge \gamma^2(\gamma - 1) - y_2 \\
&= \gamma - y_2 \ge 0, \\
2c_3 &\ge \gamma(\gamma - 1) + \gamma(\gamma - 1) - y_3 \\
&= 2 - y_3 > 0
\end{aligned}
$$
이다. $B = 0$이면 $y_1 = \gamma - 1$, $y_4 = -\gamma$이다. 첫째 자리의 무리가 $\gamma - 1$이고 넷째 자리의 무리가 $\gamma$인 칸은 표에 $\gamma - 1, 0, 1, \gamma$뿐이므로 $y_2 = 0$, $y_3 = \pm 1$이다. 따라서 $c_1 = c_2 = 0$이고 $2c_3 = \gamma(\gamma - 1) - y_3 = 1 - y_3 \ge 0$이다.

*$y_1 = 0$이고 $y_4 > 0$일 때.* $c_4 = 0$, $B = y_4 \ge \gamma - 1$, $c_2 > 0$이고 $2c_1 \ge \gamma^2(\gamma - 1) - y_2 = \gamma - y_2 \ge 0$이다. $2c_3 = \gamma y_4 - y_3$이다. $y_4 \ge 1$이면 이 값은 $\gamma - y_3 \ge 0$ 이상이다. $y_4 = \gamma - 1$이면 첫째 자리의 무리가 $0$이고 넷째 자리의 무리가 $\gamma - 1$인 칸은 $0, \gamma, 1, \gamma - 1$뿐이므로 $y_3 = \pm 1$이고 $2c_3 = 1 - y_3 \ge 0$이다.

**(3)** 내적은
$$
\begin{aligned}
\langle \alpha_1, \alpha_2 \rangle &= -\tfrac{1}{2}\gamma, \\
\langle \alpha_2, \alpha_3 \rangle &= \langle \alpha_3, \alpha_4 \rangle = -\tfrac{1}{2}, \\
\langle \alpha_1, \alpha_3 \rangle &= \langle \alpha_1, \alpha_4 \rangle = 0, \\
\langle \alpha_2, \alpha_4 \rangle &= \tfrac{1}{4}\bigl(1 - \gamma(\gamma - 1)\bigr) = 0
\end{aligned}
$$
이다. $i \ne j$이고 $m$이 $s_is_j$의 위수이면 [[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)에 의해 $m \ge 2$이고 $\langle \alpha_i, \alpha_j \rangle = -\cos(\pi/m)$이며, 내적이 $0$이면 $m = 2$이다. 내적이 $-\tfrac{1}{2}$이면 $\cos(\pi/m) = \tfrac{1}{2} = \cos(\pi/3)$이고([[trigonometric-values-and-pi-estimates|삼각함수의 값]]의 (2)) $\cos$는 $[0, \pi]$에서 순감소하므로([[inverse-cosine|아크코사인]]의 (1)의 (i)) $m = 3$이다.

$s_1s_2$의 위수를 구하자. $D = \operatorname{span}\{\alpha_1, \alpha_2\}$라 하면 단순계와 양근의 (6)에 의해 $\{\alpha_1, \alpha_2\}$는 계수가 $2$인 반사 근계 $\Phi \cap D$의 단순계이고, 근 $x$가 $D$에 속하는 것은 $c_3 = c_4 = 0$일 때이다. $y = 2x$로 적으면 (2)의 식에 의해 이 조건은 $y_1 = 0$이고 $y_3 = \gamma y_4$인 것이다. $y_4 = 0$이면 $x = \pm e_2$이다. $y_4 \ne 0$이면 $y_3 \ne 0$이고 $y_1 = 0$이므로 $x$는 (다)의 벡터이고, $|y_2|, |y_3|, |y_4|$는 $1, \gamma - 1, \gamma$를 늘어놓은 것이다. $|y_3| = \gamma|y_4|$이므로 $(|y_3|, |y_4|)$는 $(1, \gamma - 1)$이거나 $(\gamma, 1)$이고, $|y_2|$는 차례로 $\gamma$와 $\gamma - 1$이다. 무리의 열 $0, \gamma, 1, \gamma - 1$과 $0, \gamma - 1, \gamma, 1$은 표에 있다. $y_3$과 $y_4$의 부호는 같고 $y_2$의 부호는 마음대로이므로 이런 $x$는 $4 + 4 = 8$개이다. 따라서 $|\Phi \cap D| = 10$이고, [[dihedral-reflection-root-systems|계수가 2 인 반사 근계]]의 (3)에 의해 $s_1s_2$의 위수는 $10/2 = 5$이다.

**(4)** $\alpha$, $\beta$가 단위벡터이고 $\langle \alpha, \beta \rangle = -\tfrac{1}{2}$이면 $s_\beta(\alpha) = \alpha + \beta$이고 $s_\alpha(\alpha + \beta) = -\alpha + (\beta + \alpha) = \beta$이다. 이것이 뒤의 두 등식이다. $s_1(\alpha_2) = \alpha_2 + \gamma\alpha_1$, $s_2(\alpha_1) = \alpha_1 + \gamma\alpha_2$이고 $\gamma^2 - 1 = \gamma$, $\gamma^2 - \gamma = 1$이므로
$$
\begin{aligned}
s_1(\alpha_1 + \gamma\alpha_2) &= \gamma\alpha_1 + \gamma\alpha_2, \\
s_2(\gamma\alpha_1 + \gamma\alpha_2) &= \gamma\alpha_1 + \alpha_2, \\
s_1(\gamma\alpha_1 + \alpha_2) &= \alpha_2
\end{aligned}
$$
이다. 따라서 $s_1s_2s_1s_2(\alpha_1) = \alpha_2$이다. 이제 모든 $\alpha_i$는 $W(\Phi)$의 원소로 $\alpha_1$을 옮긴 것이고, [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (2)에 의해 모든 근은 어떤 $\alpha_i$를 옮긴 것이다. $\alpha = w_1(\alpha_1)$, $\beta = w_2(\alpha_1)$이면 $w = w_2w_1^{-1}$로 둔다.
:::

## 예시와 반례

:::example[근 하나를 단순근으로 쓰기]
$x = \tfrac{1}{2}(1, 1, 1, 1)$이면 $A = \tfrac{1}{2}(\gamma^2 + 1) = \tfrac{1}{2}(\gamma + 2)$입니다. $\gamma^2(\gamma + 2) = 4\gamma + 3$이고 $\gamma(\gamma + 2) = 3\gamma + 1$이므로 (2)의 식에서 계수는 차례로 $2\gamma + 1$, $3\gamma + 1$, $2\gamma$, $\gamma$입니다. 모두 양수이지만 하나도 정수가 아닙니다. 단순근을 하나씩 더해 이 근에 이르는 길은 없습니다.
:::

:::example[근 하나에서 본 나머지 근]
$e_1$과의 내적은 첫째 좌표이므로 바로 셀 수 있습니다. (나)의 근은 반씩 나뉘고, (다)의 근은 첫째 좌표의 절댓값의 두 배가 $0, 1, \gamma - 1, \gamma$인 것이 $24$개씩입니다. 그러므로 $e_1$과의 내적은 다음과 같습니다.

| 내적 | 근의 개수 |
|---|---|
| $1$, $-1$ | $1$개씩 |
| $\tfrac{1}{2}\gamma$, $-\tfrac{1}{2}\gamma$ | $12$개씩 |
| $\tfrac{1}{2}$, $-\tfrac{1}{2}$ | $20$개씩 |
| $\tfrac{1}{2}(\gamma - 1)$, $-\tfrac{1}{2}(\gamma - 1)$ | $12$개씩 |
| $0$ | $30$개 |

모두 더하면 $2 + 24 + 40 + 24 + 30 = 120$입니다. (4)에 의해 어느 근에서 보아도 같은 표가 나옵니다. $W(\Phi)$의 원소가 내적을 바꾸지 않기 때문입니다.
:::

:::counterexample[홀치환까지 모은 집합]
(다)에서 짝치환이라는 조건을 빼고 모든 치환을 허락하면 반사 근계가 되지 않습니다. $x = \tfrac{1}{2}(0, 1, \gamma - 1, \gamma)$와, 뒤의 두 자리를 맞바꾼 $r = \tfrac{1}{2}(0, 1, \gamma, \gamma - 1)$을 봅시다. $2\langle x, r \rangle = \tfrac{1}{2}(1 + 2\gamma(\gamma - 1)) = \tfrac{3}{2}$이므로 $s_r(x) = x - \tfrac{3}{2}r$이고, 이 벡터의 둘째 좌표는 $\tfrac{1}{2} - \tfrac{3}{4} = -\tfrac{1}{4}$입니다. (가), (나), (다) 어디에도, 자리를 어떻게 바꾸어도 이런 좌표는 없습니다.
:::

:::counterexample[근의 길이를 바꾸어 근계로 만들기]
$\Phi(\mathrm{H}_4)$는 근계가 아닙니다. $n(\alpha_1, \alpha_2) = -\gamma$가 정수가 아니기 때문입니다. 근마다 길이를 따로 바꾸어도 소용없습니다. 양수 $c$, $d$에 대하여
$$
\begin{aligned}
&n(c\alpha_1, d\alpha_2)\,n(d\alpha_2, c\alpha_1) \\
&\quad = 4\langle \alpha_1, \alpha_2 \rangle^2 = \gamma^2
\end{aligned}
$$
이고 $\gamma^2 = \gamma + 1$은 $2$와 $3$ 사이의 수이므로, 두 수가 함께 정수일 수 없습니다.
:::

## 확인 질문

:::check[두 벡터 ½(γ, 1, 0, γ − 1)과 ½(1, γ, 0, γ − 1) 가운데 근은 어느 것인가?]
앞의 것만 근입니다. $0, 1, \gamma - 1, \gamma$가 놓인 자리는 앞의 것에서 차례로 $3, 2, 4, 1$이고, $\sigma(1) = 3$, $\sigma(2) = 2$, $\sigma(3) = 4$, $\sigma(4) = 1$인 치환은 $(1\ 3\ 4)$로 짝치환입니다. 뒤의 것에서는 $3, 1, 4, 2$이고 그 치환은 길이 $4$인 순환치환 $(1\ 3\ 4\ 2)$로 홀치환입니다. 좌표의 절댓값이 서로 다르므로 다른 방법으로 (다)의 꼴이 될 수도 없습니다.
:::

:::check[$e_1$과 $e_2$ 모두와 직교하는 근은 몇 개인가?]
$4$개입니다. 첫째 좌표와 둘째 좌표가 모두 $0$이어야 하는데, (나)에는 $0$인 좌표가 없고 (다)에는 하나뿐입니다. 남는 것은 (가)의 $\pm e_3$, $\pm e_4$입니다.
:::
