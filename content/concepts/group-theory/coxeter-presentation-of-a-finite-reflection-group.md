---
title: 유한 반사군의 콕세터 표시
title_en: The Coxeter Presentation of a Finite Reflection Group
aliases: [반사군은 콕세터 군이다, 단순계의 콕세터 행렬, 바일 군의 콕세터 표시, Coxeter presentation of a finite reflection group, Weyl groups are Coxeter groups, reflections in a finite reflection group]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "유한 반사군은 단순 반사들을 생성원으로 하는 콕세터 군이고, 관계는 두 단순 반사의 곱의 위수뿐이다. 콕세터 군의 근과 길이는 반사 근계의 근과 뒤집히는 양근의 수로 옮겨진다. 이 군에 든 반사는 모두 근의 반사이다."
requires: [reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, simple-reflections-generate-a-reflection-group, angles-between-simple-roots, root-system, base-of-a-root-system, weyl-group-acts-simply-transitively, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, geometric-representation-is-faithful, root-system-of-a-coxeter-group, length-and-positive-roots, reflections-and-strong-exchange, inner-product-space, norm-in-inner-product-space, orthogonal-map, linear-map-determined-by-basis, injective-surjective-bijective, order-of-an-element]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.1절 Example 1.3, Example 1.6, p.3; 1.2절 Example 1.12, Example 1.14, p.4; 1.3절 Theorem 1.19, p.5"
    checked: original
    note: "(1)은 Theorem 1.19 의 (2)이다. 출처는 증명 없이 적는다. 정다각형의 대칭군과 부호 치환의 군의 표시도 예로 있다. 앞의 것의 정오각형인 경우가 예시 '정오각형의 대칭군'의 군이고, 뒤의 것이 예시 '좌표를 바꾸고 부호를 바꾸는 군'의 군이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절 Theorem 2.1.1 뒤의 셋째 문단, p.15; 2.2절 p.16–18, Figure 2.2, p.17, Theorem 2.2.2, p.18; 2.4절 Definition 2.4.1 앞의 문단, p.22"
    checked: original
    note: "출처는 모든 유한 반사군이 유한 콕세터 계의 기하 표현에서 나온다고 증명 없이 적고(p.15), 콕세터 계의 단순근이 단순계라는 Theorem 2.2.2 를 다른 책에서 인용한다. (2)는 두 쪽의 근을 견주는 것으로, 이 항목에서 증명한다. 기하 표현의 반사가 모두 생성원의 켤레라는 것((4)에 해당한다)은 2.4절에 다른 책을 인용해 적혀 있고, 위수가 2 이지만 반사가 아닌 원소의 예로 A₅형의 (16)(25)(34)를 든다. 반례 '제곱이 1 인 원소가 모두 반사인 것은 아니다'와 같은 생각이다. Figure 2.2 는 정오각형의 대칭군의 근계의 그림이다."
  - ref: geck-malle-reflection-groups
    loc: "2.11 Root systems, 2.12 Proposition, p.16"
    checked: original
    note: "출처는 근계와 단순계에서 시작해 두 단순 반사의 곱의 위수로 콕세터 행렬을 만들고, 근계의 반사군이 그 행렬의 콕세터 군이라고 적는다. (1)에 해당한다. (3)은 2.12 이다. 출처는 2.12 에 증명을 붙이지 않는다."
  - ref: martelli-coxeter-polyhedra
    loc: "4.2 Coxeter polyhedron, Theorem 27, p.19"
    checked: original
    note: "출처는 콕세터 다면체의 면의 반사로 생성된 군의 표시를, 다면체를 옮긴 조각들이 공간을 채운다는 것과 함께 증명의 줄거리로 적는다. 구면의 경우가 (1)에 해당한다. 이 항목은 조각을 이어 붙이지 않고 근으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 경계의 경우를 다시 따졌다. 자기 검토에서 계수가 2 인 근계만의 진술을 아무 계수에 인용한 곳, 출처의 절 번호, 근거 없이 쓴 판정법을 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
반사 근계 $\Phi$와 $\hat{x}$, $\hat{\Phi}$는 [[reflection-root-system|반사 근계]], 유한 반사군과 $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 단순계와 양근은 [[simple-system-of-a-reflection-root-system|단순계와 양근]], 반사 $s_x$와 $\operatorname{span}$은 [[root-system|근계]]의 것이다. 콕세터 계는 [[coxeter-system|콕세터 계]], $V_M$, $B_M$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], $\Phi(M)$과 $wv$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]], 길이 $\operatorname{len}$은 [[length-and-positive-roots|길이와 뒤집히는 양근]], 콕세터 계의 반사의 집합 $T$는 [[reflections-and-strong-exchange|콕세터 계의 반사와 강한 교환]]의 것이다.

$E$는 유한차원 실내적공간, $\Phi$는 $E$ 안의 반사 근계, $\Delta = \{\alpha_1, \dots, \alpha_n\}$($n \ge 0$, $\alpha_i$는 서로 다르다)은 $\Phi$의 단순계이고, $\Phi^+$와 $\Phi^-$는 $\Delta$에 관한 양근과 음근 전체이다. $s_i = s_{\alpha_i} \in W(\Phi)$로 쓴다. $m(i, i) = 1$이고 $i \ne j$이면 $m(i, j)$가 $s_is_j$의 위수인 행렬을 $M$이라 하고 **$\Delta$의 콕세터 행렬**이라 한다. $V_M$의 단순근은 이 항목에서 $e_1, \dots, e_n$으로 쓴다.

다음이 성립한다.

1. (**콕세터 표시**) $M$은 성분이 모두 유한한 콕세터 행렬이고 $(W(\Phi); s_1, \dots, s_n)$은 $M$의 콕세터 계이다. 따라서 모든 유한 반사군은 콕세터 군과 동형이다.
2. (**두 공간의 비교**) 모든 $i$에서 $\iota(e_i) = \hat{\alpha}_i$인 선형사상 $\iota : V_M \to E$는 단사이고 상은 $\operatorname{span} \Phi$이다. 모든 $v, v' \in V_M$과 $w \in W(\Phi)$에서
   $$
   \begin{aligned}
   B_M(v, v') &= \langle \iota(v), \iota(v') \rangle, \\
   \iota(wv) &= w(\iota(v))
   \end{aligned}
   $$
   이다. 따라서 $B_M$은 $V_M$ 위의 내적이다. $\iota$는 $M$의 근 전체를 $\hat{\Phi}$로, 양근 전체를 $\{\hat{\beta} : \beta \in \Phi^+\}$로 보낸다.
3. (길이) 모든 $w \in W(\Phi)$에서
   $$
   \begin{aligned}
   \operatorname{len}(w) = |\{&\beta \in \Phi^+ : \\
   &w(\beta) \in \Phi^-\}|
   \end{aligned}
   $$
   이다. 특히 $w(\Phi^+) = \Phi^+$이면 $w = 1$이다. $w \in W(\Phi)$이고 $w(\alpha_i) \in \Phi^+$이면 $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$, $w(\alpha_i) \in \Phi^-$이면 $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$이다.
4. (**군 안의 반사**) $x \in E$, $x \ne 0_E$이고 $s_x \in W(\Phi)$이면 $\hat{x} \in \hat{\Phi}$이다. 곧 $W(\Phi)$에 속하는 $E$의 반사는 근의 반사뿐이고, 그 전체는 $\{s_\alpha : \alpha \in \Phi\} = T$이다.
5. (근계이면) $\Phi$가 $E$ 안의 근계이면 $\Delta$는 밑이고 $(W(\Phi); s_1, \dots, s_n)$은 바일 군의 콕세터 계이다. $\operatorname{len}$은 [[weyl-group-acts-simply-transitively|바일 군의 길이와 단순 추이성]]의 길이와 같고, $i \ne j$이면 $m(i, j) \in \{2, 3, 4, 6\}$이다.
:::

:::english
Reflection root systems $\Phi$, $\hat{x}$, $\hat{\Phi}$, finite reflection groups, $W(\Phi)$, simple systems, positive roots, reflections $s_x$, $\operatorname{span}$, Coxeter systems, $V_M$, $B_M$, $\Phi(M)$, $wv$, the length $\operatorname{len}$ and the set $T$ of reflections of a Coxeter system are as in their entries.

$E$ is a finite-dimensional real inner product space, $\Phi$ is a reflection root system in $E$, $\Delta = \{\alpha_1, \dots, \alpha_n\}$ (with $n \ge 0$ and distinct $\alpha_i$) is a simple system of $\Phi$, and $\Phi^+$, $\Phi^-$ are the sets of positive and negative roots with respect to $\Delta$. We write $s_i = s_{\alpha_i} \in W(\Phi)$. Let $M$ be the matrix with $m(i, i) = 1$ and $m(i, j)$ the order of $s_is_j$ for $i \ne j$; it is called the **Coxeter matrix of $\Delta$**. In this entry the simple roots of $V_M$ are written $e_1, \dots, e_n$.

The following hold.

(1) (**Coxeter presentation**) $M$ is a Coxeter matrix with finite entries and $(W(\Phi); s_1, \dots, s_n)$ is a Coxeter system of $M$. Hence every finite reflection group is isomorphic to a Coxeter group.

(2) (**Comparison of the two spaces**) The linear map $\iota : V_M \to E$ with $\iota(e_i) = \hat{\alpha}_i$ for all $i$ is injective with image $\operatorname{span} \Phi$. For all $v, v' \in V_M$ and $w \in W(\Phi)$, $B_M(v, v') = \langle \iota(v), \iota(v') \rangle$ and $\iota(wv) = w(\iota(v))$. Hence $B_M$ is an inner product on $V_M$. The map $\iota$ sends the set of roots of $M$ onto $\hat{\Phi}$ and the set of positive roots onto $\{\hat{\beta} : \beta \in \Phi^+\}$.

(3) (Length) For all $w \in W(\Phi)$, $\operatorname{len}(w) = |\{\beta \in \Phi^+ : w(\beta) \in \Phi^-\}|$. In particular $w(\Phi^+) = \Phi^+$ implies $w = 1$. For $w \in W(\Phi)$, if $w(\alpha_i) \in \Phi^+$ then $\operatorname{len}(ws_i) = \operatorname{len}(w) + 1$, and if $w(\alpha_i) \in \Phi^-$ then $\operatorname{len}(ws_i) = \operatorname{len}(w) - 1$.

(4) (**Reflections in the group**) If $x \in E$, $x \ne 0_E$ and $s_x \in W(\Phi)$ then $\hat{x} \in \hat{\Phi}$. That is, the only reflections of $E$ in $W(\Phi)$ are the reflections of roots, and the set of all of them is $\{s_\alpha : \alpha \in \Phi\} = T$.

(5) (Root systems) If $\Phi$ is a root system in $E$, then $\Delta$ is a base and $(W(\Phi); s_1, \dots, s_n)$ is a Coxeter system of the Weyl group. The length $\operatorname{len}$ is the length of the entry on length in the Weyl group, and $m(i, j) \in \{2, 3, 4, 6\}$ for $i \ne j$.
:::

## 직관

거울 몇 장으로 만든 유한한 만화경이 있습니다. 거울을 $s_1, s_2, s_1, s_3$의 차례로 비추는 것처럼 적은 두 가지 방법이 같은 결과를 내는지 알고 싶습니다. (1)은 거울 두 장씩의 사정만 알면 된다고 말합니다. 두 거울이 이루는 각에서 $s_is_j$를 몇 번 되풀이하면 제자리인지 나오고, 그 밖의 모든 관계는 여기서 따라 나옵니다. 거울 세 장이 어울려야만 생기는 숨은 관계는 없습니다.

증명은 관계를 하나씩 찾아 나서지 않습니다. 같은 관계로 추상적인 군을 만들고, 그 군이 움직이는 공간 $V_M$을 만화경이 있는 공간 $E$ 안에 놓아 봅니다. 두 단순근 사이의 각이 정확히 $\pi - \pi/m$이어서 $V_M$의 형식의 값과 $E$의 내적의 값이 맞아떨어집니다. 두 그림이 겹치니 $E$에서 아무 일도 하지 않는 원소는 $V_M$에서도 아무 일도 하지 않고, 기하 표현이 충실하므로 그 원소는 $1$입니다.

(4)는 거울이 숨어 있지 않다는 말입니다. 근계의 거울을 이리저리 비추다 보면 근과 관계없는 새 거울이 나올 법도 합니다. 그런 거울이 있다면 그 거울 위에 있으면서 근의 거울 어디에도 놓이지 않은 점을 고를 수 있습니다. 그 점은 새 거울에 비추어도 그대로인데, 근의 거울을 피한 점을 그대로 두는 원소는 $1$뿐입니다.

## 증명

:::idea
(1)과 (2)는 한꺼번에 증명합니다. $\iota$가 형식을 지킨다는 것은 단순근 사이의 각의 식이고, 반사를 지킨다는 것은 그 결과입니다. (4)에서는 $x$와 수직인 정칙 벡터를 찾습니다.
:::

:::hint
$W(M)$의 원소 $u$가 $W(\Phi)$에서 $1$이 되었다면 모든 $v \in V_M$에서 $\iota(uv) = \iota(v)$입니다.
:::

:::hint
(4)에서 $\hat{x} \notin \hat{\Phi}$이면 각 근에서 $x$ 방향의 성분을 뺀 벡터는 $0$이 아닙니다. 유한 개의 $0$이 아닌 벡터를 한꺼번에 피하는 벡터를 $x$와 수직인 부분공간에서 고르세요.
:::

:::proof
**(1), (2)** [[angles-between-simple-roots|두 단순근 사이의 각]]의 (2)에 의해 $i \ne j$이면 $m(i, j)$는 $2$ 이상인 정수이고 $\langle \hat{\alpha}_i, \hat{\alpha}_j \rangle = -\cos(\pi/m(i, j))$이다. $s_js_i = (s_is_j)^{-1}$의 위수는 $s_is_j$의 위수와 같으므로 $M$은 콕세터 행렬이다. $\hat{\Delta}$는 $\hat{\Phi}$의 단순계이므로(단순계와 양근의 (7)) $\hat{\alpha}_1, \dots, \hat{\alpha}_n$은 $\operatorname{span} \hat{\Phi} = \operatorname{span} \Phi$의 기저이고(단순계와 양근의 (1), 반사 근계의 (3)), $\iota$는 단사이며 상은 $\operatorname{span} \Phi$이다. 모든 $i$, $j$에서 $B_M(e_i, e_j) = \langle \hat{\alpha}_i, \hat{\alpha}_j \rangle$이고 양변이 쌍선형이므로 모든 $v, v'$에서 $B_M(v, v') = \langle \iota(v), \iota(v') \rangle$이다. $\iota$가 단사이므로 $v \ne 0$이면 $B_M(v, v) > 0$이고, $B_M$은 내적이다.

$W' = W(M)$의 표준 생성원을 $t_1, \dots, t_n$이라 하자. $s_i^2 = 1$이고 $(s_is_j)^{m(i,j)} = 1$이므로 $f(t_i) = s_i$인 준동형 $f : W' \to W(\Phi)$가 있고([[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (2)), [[simple-reflections-generate-a-reflection-group|단순 반사가 생성하는 반사군]]의 (3)에 의해 $f$는 전사이다. $v \in V_M$이면
$$
\begin{aligned}
\iota(t_iv) &= \iota(v) - 2B_M(e_i, v)\hat{\alpha}_i \\
&= \iota(v) - 2\langle \hat{\alpha}_i, \iota(v) \rangle\hat{\alpha}_i \\
&= s_i(\iota(v))
\end{aligned}
$$
이다. $\hat{\alpha}_i$가 단위벡터이고 $s_{\hat{\alpha}_i} = s_i$이기 때문이다. $W'$의 원소는 $t_i$ 몇 개의 곱이므로 모든 $u \in W'$에서 $\iota(uv) = f(u)(\iota(v))$이다. $f(u) = 1$이면 $\iota$가 단사이므로 모든 $v$에서 $uv = v$이고, [[geometric-representation-is-faithful|기하 표현은 충실하다]]의 (1)에 의해 $u = 1$이다. 따라서 $f$는 동형사상이고 $(W(\Phi); s_1, \dots, s_n)$은 $M$의 콕세터 계이다(콕세터 계의 (1)). 이 콕세터 계의 기하 표현에서 $s_iv = t_iv$이므로 $\iota(wv) = w(\iota(v))$이다. 유한 반사군 $W$에는 $W(\Phi_W) = W$인 반사 근계 $\Phi_W$가 있고(유한 반사군의 (4)) 단순계도 있으므로(단순계와 양근의 (2)) (1)의 마지막 문장이 성립한다.

$w \in W(\Phi)$는 직교사상이므로 $\iota(we_i) = w(\hat{\alpha}_i)$는 $w(\alpha_i)$를 길이 $1$로 고친 것이고, 모든 근은 $w(\alpha_i)$ 꼴이다(단순 반사가 생성하는 반사군의 (2)). 따라서 $\iota(\Phi(M)) = \hat{\Phi}$이다. $\iota$는 $e_i$의 계수를 $\hat{\alpha}_i$의 계수로 옮기므로 $M$의 양근은 $\hat{\Delta}$에 관한 양근으로 가고, 그 전체는 $\{\hat{\beta} : \beta \in \Phi^+\}$이다(단순계와 양근의 (7)).

**(3)** $\beta \in \Phi^+$이고 $\hat{\beta} = \iota(\gamma)$, $\gamma \in \Phi(M)$이라 하면 $\iota(w\gamma) = w(\hat{\beta})$는 $w(\beta)$를 길이 $1$로 고친 것이다. (2)에 의해 $\gamma$는 양근이고, $w\gamma$가 음근인 것은 정확히 $w(\beta) \in \Phi^-$일 때이다. $\beta$를 $\gamma$로 보내는 함수는 $\Phi^+$에서 $M$의 양근 전체로의 전단사이므로(반사 근계의 (3)) 길이와 뒤집히는 양근의 (3)과 (2)에서 (3)의 모든 문장이 나온다.

**(4)** $s_x \in W(\Phi)$인데 $\hat{x} \notin \hat{\Phi}$라고 하자. $-\hat{x} \in \hat{\Phi}$이면 $\hat{x} \in \hat{\Phi}$이므로, $\Phi$의 어느 원소도 $x$의 실수배가 아니다. $H = \{y \in E : \langle y, x \rangle = 0\}$이라 하고 $\alpha \in \Phi$마다 $\alpha' = \alpha - \langle \alpha, \hat{x} \rangle\hat{x}$로 두면 $\alpha' \in H$이고 $\alpha' \ne 0_E$이다. [[base-of-a-root-system|근계의 밑]]의 (1)을 내적공간 $H$와 유한집합 $\{\alpha' : \alpha \in \Phi\}$에 쓰면, 모든 $\alpha \in \Phi$에서 $\langle t, \alpha' \rangle \ne 0$인 $t \in H$가 있다. $t \perp x$이므로 $\langle t, \alpha \rangle = \langle t, \alpha' \rangle \ne 0$이고 $t$는 $\Phi$-정칙이다. 단순계와 양근의 (2)에 의해 양근 전체가 $\Phi^+(t)$인 단순계 $\Delta'$이 있다. $s_x(t) = t$이고 $s_x \in W(\Phi)$는 $\Phi$를 $\Phi$로 보내는 직교사상이므로 $\alpha \in \Phi$이면
$$
\begin{aligned}
\langle t, s_x(\alpha) \rangle &= \langle s_x(t), s_x(\alpha) \rangle \\
&= \langle t, \alpha \rangle
\end{aligned}
$$
이다. 따라서 $s_x(\Phi^+(t)) = \Phi^+(t)$이고, $\Delta'$에 (3)을 쓰면 $s_x = 1$이다. $s_x(x) = -x \ne x$이므로 모순이다.

$\alpha = w(\alpha_i)$이면 $s_\alpha = ws_iw^{-1}$이므로(유한 반사군의 (2)) $\{s_\alpha : \alpha \in \Phi\} \subseteq T$이고, $ws_iw^{-1} = s_{w(\alpha_i)}$이므로 거꾸로도 성립한다.

**(5)** 단순계와 양근의 (4)에 의해 $\Delta$는 밑이고 양근 전체도 같다. 두 길이는 모두 단순 반사의 곱으로 쓸 때 필요한 가장 작은 개수이다. $i \ne j$이고 $m = m(i, j)$라 하자. $\Phi$가 근계이므로 $n(\alpha_i, \alpha_j)$와 $n(\alpha_j, \alpha_i)$는 정수이고([[root-system|근계]]의 조건 (iv)), 그 곱은
$$
\begin{aligned}
n(\alpha_i, \alpha_j)\,n(\alpha_j, \alpha_i) &= 4\langle \hat{\alpha}_i, \hat{\alpha}_j \rangle^2 \\
&= 4\cos^2(\pi/m)
\end{aligned}
$$
이다. $m \ge 2$에서 $m$이 커지면 $\cos(\pi/m)$은 $0$ 이상이면서 커지고(콕세터 행렬의 쌍선형 형식과 기하 표현의 (1)) 언제나 $1$보다 작다. 따라서 이 곱은 $0$ 이상 $4$ 미만인 정수, 곧 $0$, $1$, $2$, $3$ 가운데 하나이다. 두 단순근 사이의 각의 (3)에 의해 $m = 2, 3, 4, 6$에서 $4\cos^2(\pi/m)$은 차례로 $0$, $1$, $2$, $3$이고, 서로 다른 $m$에서는 값이 다르므로 $m \in \{2, 3, 4, 6\}$이다.
:::

## 예시와 반례

:::example[정오각형의 대칭군]
$\Phi$가 원점을 중심으로 하는 정십각형의 꼭짓점 열 개이면 $\Phi$는 반사 근계이고 단순계의 원소는 둘입니다. 두 단순근이 이루는 각은 $4\pi/5$이므로 $m(1, 2) = 5$입니다. $W(\Phi)$는 원소가 $10$개이고, 두 생성원과 관계 $s_1^2 = s_2^2 = (s_1s_2)^5 = 1$만으로 정해집니다. $5 \notin \{2, 3, 4, 6\}$이므로 (5)에 의해 $\Phi$는 $\mathbb{R}^2$ 안의 근계가 아닙니다.
:::

:::example[좌표를 바꾸고 부호를 바꾸는 군]
이 예에서 $e_1, e_2, e_3$은 $\mathbb{R}^3$의 표준기저입니다. $\Phi$가 $\pm e_i \pm e_j$($i < j$)와 $\pm e_i$의 열여덟 개이면 $\alpha_1 = e_1 - e_2$, $\alpha_2 = e_2 - e_3$, $\alpha_3 = e_3$은 단순계입니다. $s_1$과 $s_2$는 이웃한 두 좌표를 바꾸고 $s_3$은 셋째 좌표의 부호를 바꿉니다. $m(1, 2) = 3$, $m(2, 3) = 4$, $m(1, 3) = 2$이고 군의 원소는 $48$개입니다. $\Phi$에 길이가 $\sqrt{2}$와 $1$인 근이 섞여 있어도 $M$은 $\hat{\Phi}$로 만든 것과 같습니다.
:::

:::counterexample[군을 생성하는 두 근이 늘 단순계인 것은 아니다]
단순계 대신 군을 생성하는 아무 근의 모임을 고르면 (2)가 깨집니다. 정삼각형의 대칭군에서 두 단순근 $\alpha$, $\beta$ 대신 $\alpha$와 $\alpha + \beta$를 고르면, 두 반사는 여전히 군을 생성하고 곱의 위수는 $3$입니다. 그러나 두 단위벡터의 내적은 $-\cos(\pi/3) = -\tfrac{1}{2}$이 아니라 $\tfrac{1}{2}$입니다.
:::

:::counterexample[제곱이 1 인 원소가 모두 반사인 것은 아니다]
(4)는 $W(\Phi)$ 안의 반사에 관한 것입니다. $e_1, e_2$가 $\mathbb{R}^2$의 표준기저이고 $\Phi = \{e_1, -e_1, e_2, -e_2\}$이면 $s_{e_1}s_{e_2}$는 $v$를 $-v$로 보내고 제곱하면 $1$이지만 반사가 아닙니다. $W(\Phi)$의 반사는 $s_{e_1}$과 $s_{e_2}$ 둘뿐입니다.
:::

## 확인 질문

:::check[$\Phi = \emptyset$이면 (1)은 무엇을 말하는가?]
$\Delta = \emptyset$, $n = 0$이고 $W(\Phi) = \{1\}$입니다. 크기가 $0$인 콕세터 행렬의 콕세터 군도 $\{1\}$이므로 (1)이 성립합니다. $E$에 $0_E$가 아닌 벡터가 있어도 $W(\Phi)$에 든 반사는 없습니다.
:::

:::check[단순계를 바꾸면 $\Delta$의 콕세터 행렬은 어떻게 바뀌는가?]
번호의 순서만 바뀝니다. 다른 단순계는 $w(\Delta)$($w \in W(\Phi)$)이고, $s_{w(\alpha_i)}s_{w(\alpha_j)} = w(s_is_j)w^{-1}$의 위수는 $s_is_j$의 위수와 같습니다.
:::
