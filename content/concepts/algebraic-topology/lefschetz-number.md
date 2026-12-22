---
title: 레프셰츠 수
title_en: The Lefschetz Number
aliases: [연속함수의 레프셰츠 수, Lefschetz number]
kind: definition
proof: full
field: algebraic-topology
msc: ["55M20", "55N10"]
level: undergrad
summary: 단체 복합체의 실현에서 자신으로 가는 연속함수가 체 계수 호몰로지에 유도하는 선형사상들의 대각합을 차원마다 부호를 바꾸어 더한 체의 원소를 정의한다. 호모토픽한 함수에서 같고 같은 공간을 다른 복합체로 나누어 셈해도 같으며, 단체 근사 하나의 대각성분으로 셈할 수 있다. 모든 체의 레프셰츠 수가 하나의 정수에서 나온다는 것과, 비순환인 복합체에서는 늘 1이라는 것을 함께 보인다.
requires: [abstract-simplicial-complex, chain-group, simplicial-homology, augmentation-and-reduced-homology, chain-map-of-a-simplicial-map, geometric-realization, realization-of-a-simplicial-map, subdivision-preserves-homology, simplicial-approximation, induced-homomorphism-of-a-continuous-map, homotopy-of-maps, homeomorphism, contractible-space, euler-characteristic-of-a-complex, field, homology-with-field-coefficients, trace-of-linear-map-over-a-field, continuous-map, topological-space, hopf-trace-formula, homotopy-invariance-of-homology, restriction-of-scalars, functoriality-for-continuous-maps, matrix-in-bases-over-a-field, trace-over-a-field, subdivision-chain-map, simplicial-approximation-theorem, topological-invariance-of-homology, simplicial-complex-examples, simplicial-approximation-examples, integers-modulo-n, realization-of-a-simplex-is-contractible]
sources:
  - ref: bjorner-brouwer
    loc: "4절 Appendix: Fixed point theorems and homology, 4.1 Lefschetz' theorem, pp.38–39"
    checked: original
    note: "정의의 근거이다. 출처는 유한 단체 복합체 ∆ 와 아무 체 k 에서 f : ‖∆‖ → ‖∆‖ 의 레프셰츠 수 L_k(f) 를 이 항목과 같은 교대합으로 정의하고, 꼬임 부분군으로 나눈 정수 호몰로지로 정수 L(f) 를 따로 정의한 뒤 보편 계수 정리에 의해 L_Q(f) = L(f) 라고 적는다. (6)은 그 정수를 꼬임이나 보편 계수 정리 없이 단체 근사의 대각성분으로 얻는다. (3)의 (i)은 출처가 같은 쪽에서 오일러 지표가 항등함수의 레프셰츠 수와 같다고 적은 것이다. 출처는 같은 쪽에서 호프 대각합 공식이 f 의 호모토피류에만 달린 양을 간단한 셈으로 구하게 해 준다고 적는다((2), (5)). 이 절은 자세한 증명을 적지 않는다고 38쪽에서 밝힌다."
  - ref: abdullahi-kumam-staecker-digital-lefschetz
    loc: "3. Simplicial Lefschetz Number, Definition 22, Example 23, p.7; Example 26, Theorem 27, Example 28 과 그 뒤 문단, p.8; Example 30, p.9; Theorem 36 의 증명, p.10"
    checked: original
    note: "출처는 디지털 상의 함수에서 같은 꼴의 교대합을 정의하고, 상수함수에서 1(Example 23), 항등함수에서 오일러 지표(Example 26)임을 보인다. (3)과 같은 셈이다. 출처의 Theorem 27 은 'strongly homotopic' 인 함수에서 같은 수가 나온다고 진술한다. 디지털 상의 호모토피는 이 항목의 호모토피와 다른 개념이다. Example 28 은 (5)의 (ii)처럼 사슬군의 대각합으로 셈하고, 그 뒤 문단은 그 대각합이 자신으로 가는 단체를 방향의 부호를 붙여 센 수라고 적는다. 확인 질문 '꼭짓점을 공유하는 두 삼각형의 둘레를 맞바꾸면 레프셰츠 수는 얼마인가?'는 Example 30 과 같은 셈이다. 그 예에서도 자신으로 가는 것이 꼭짓점 하나뿐이어서 수가 1 이다. Theorem 36 의 증명은 'strongly contractible' 인 디지털 상의 모든 함수의 수가 상수함수의 것과 같은 1 이라고 적는다. (7)의 둘째 문장과 같은 꼴이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, 꼭짓점 집합 $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, $C_p(K; F)$와 $e_\sigma$는 [[chain-group|사슬군]]의 것, $H_p(K; F)$는 [[simplicial-homology|단체 호몰로지]]의 것, 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것이다. 단체 사상 $f$의 $f_\#$는 [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 것이다. 실현 $X_K$는 [[geometric-realization|기하적 실현]]의 것, $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이고, 세분 사슬 사상 $\lambda^{K,N}$은 [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 것, 단체 근사는 [[simplicial-approximation|단체 근사]]의 것, 유도하는 준동형 $H_p^{K,L}(\varphi)$는 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 것이다. 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것, 축약가능은 [[contractible-space|축약가능한 공간]]의 것이다. 오일러 지표와 $(-1)^p$는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이고, $(-1)^p$를 체의 원소에 곱할 때는 그 체의 $1$ 또는 $-1$로 읽는다. $F$는 [[field|체]]이다. [[homology-with-field-coefficients|체 계수 호몰로지의 차원]]에서와 같이 $H_p(K; F)$는 $F$ 위의 유한차원 벡터공간이고, 대각합 $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 것이다. 정수 $k$에 대하여 $k \cdot 1$은 $F$의 $1$의 정수배이다.

**레프셰츠 수.** $K$가 단체 복합체이고 $n = |V(K)|$이며 $\varphi : X_K \to X_K$가 [[continuous-map|연속함수]]라 하자. $F$의 원소
$$
\sum_{p=0}^{n-1} (-1)^p \operatorname{tr} H_p^{K,K}(\varphi)
$$
를 $\varphi$의 ($F$ 계수) **레프셰츠 수**(Lefschetz number)라 한다. 여기서 $H_p^{K,K}(\varphi) : H_p(K; F) \to H_p(K; F)$는 $F$ 계수의 것이다. $K = \emptyset$이면 이것은 빈 합 $0$이다. 이 사이트는 레프셰츠 수에 기호를 두지 않는다.

다음이 성립한다. 아래에서 $K$, $L$은 단체 복합체이고 $\varphi : X_K \to X_K$는 연속함수이다.

1. (어디까지 더해도 같다) $m \ge -1$이 $p > m$인 모든 정수 $p$에서 $K^{(p)} = \emptyset$인 정수이면, $\varphi$의 레프셰츠 수는 $\sum_{p=0}^{m} (-1)^p \operatorname{tr} H_p^{K,K}(\varphi)$이다.
2. (호모토피) $\varphi$가 연속함수 $\psi : X_K \to X_K$와 호모토픽하면 $\varphi$와 $\psi$의 레프셰츠 수는 같다.
3. (항등함수와 상수함수)
   - (i) $X_K$의 항등함수의 레프셰츠 수는 $k \cdot 1$이다. 여기서 $k$는 $K$의 오일러 지표이다.
   - (ii) $K \ne \emptyset$이고 $\varphi$가 상수함수이면 $\varphi$의 레프셰츠 수는 $1$이다.
4. (합성의 순서와 복합체 바꾸기)
   - (i) $\alpha : X_K \to X_L$과 $\gamma : X_L \to X_K$가 연속이면, $\gamma \circ \alpha : X_K \to X_K$와 $\alpha \circ \gamma : X_L \to X_L$의 레프셰츠 수는 같다.
   - (ii) $\theta : X_K \to X_L$이 위상동형사상이면 $\theta \circ \varphi \circ \theta^{-1} : X_L \to X_L$의 레프셰츠 수는 $\varphi$의 레프셰츠 수와 같다.
   - (iii) $Y$가 [[topological-space|위상공간]]이고 $h : Y \to Y$가 연속이며 $\theta_1 : Y \to X_K$와 $\theta_2 : Y \to X_L$이 위상동형사상이면, $\theta_1 \circ h \circ \theta_1^{-1}$과 $\theta_2 \circ h \circ \theta_2^{-1}$의 레프셰츠 수는 같다.
5. (대각성분으로 셈하기) $m$이 (1)의 것이라 하자.
   - (i) $g$가 $\varphi$의 $N$번 세분한 단체 근사이고 $f = g_\# \circ \lambda^{K,N}$이면, $\varphi$의 레프셰츠 수는
     $$
     \begin{aligned}
     &\sum_{p=0}^{m} (-1)^p \operatorname{tr} f_p \\
     &\ = \sum_{p=0}^{m} (-1)^p \\
     &\quad\ \cdot \sum_{\sigma \in K^{(p)}} f_p(e_\sigma)(\sigma)
     \end{aligned}
     $$
     이다.
   - (ii) $f : K \to K$가 단체 사상이면 $X_f$의 레프셰츠 수는
     $$
     \begin{aligned}
     &\sum_{p=0}^{m} (-1)^p \\
     &\quad \cdot \sum_{\sigma \in K^{(p)}} (f_\#)_p(e_\sigma)(\sigma)
     \end{aligned}
     $$
     이다.
6. (하나의 정수에서 나온다) 정수 $a$가 정확히 하나 있어, 모든 체 $F$에서 $\varphi$의 $F$ 계수 레프셰츠 수는 $a \cdot 1$이다. $\mathbb{R}$ 계수 레프셰츠 수가 실수로 본 $a$이다. 따라서 어떤 체 계수의 레프셰츠 수가 $0$이 아니면 $\mathbb{R}$ 계수 레프셰츠 수도 $0$이 아니다.
7. (비순환인 복합체) $K$가 $F$ 계수로 비순환이면 $\varphi$의 $F$ 계수 레프셰츠 수는 $1$이다. $X_K$가 축약가능하면 모든 체 $F$에서 그렇다.
:::

:::english
Let $F$ be a field, $K$ a (finite) simplicial complex, $n = |V(K)|$, and $\varphi : X_K \to X_K$ a continuous map. The element
$$
\sum_{p=0}^{n-1} (-1)^p \operatorname{tr} H_p^{K,K}(\varphi)
$$
of $F$ is called the **Lefschetz number** of $\varphi$ (with coefficients in $F$). For $K = \emptyset$ it is the empty sum $0$. In the following $K$, $L$ are simplicial complexes and $\varphi : X_K \to X_K$ is continuous.

1. If $m \ge -1$ and $K^{(p)} = \emptyset$ for all $p > m$, the Lefschetz number of $\varphi$ is $\sum_{p=0}^{m} (-1)^p \operatorname{tr} H_p^{K,K}(\varphi)$.
2. If $\varphi$ is homotopic to a continuous map $\psi : X_K \to X_K$, then $\varphi$ and $\psi$ have the same Lefschetz number.
3. (i) The Lefschetz number of the identity of $X_K$ is $k \cdot 1$, where $k$ is the Euler characteristic of $K$. (ii) If $K \ne \emptyset$ and $\varphi$ is constant, its Lefschetz number is $1$.
4. (i) If $\alpha : X_K \to X_L$ and $\gamma : X_L \to X_K$ are continuous, then $\gamma \circ \alpha$ and $\alpha \circ \gamma$ have the same Lefschetz number. (ii) If $\theta : X_K \to X_L$ is a homeomorphism, then $\theta \circ \varphi \circ \theta^{-1}$ has the same Lefschetz number as $\varphi$. (iii) If $Y$ is a topological space, $h : Y \to Y$ is continuous, and $\theta_1 : Y \to X_K$, $\theta_2 : Y \to X_L$ are homeomorphisms, then $\theta_1 \circ h \circ \theta_1^{-1}$ and $\theta_2 \circ h \circ \theta_2^{-1}$ have the same Lefschetz number.
5. Let $m$ be as in (1). (i) If $g$ is a simplicial approximation of $\varphi$ after $N$ subdivisions and $f = g_\# \circ \lambda^{K,N}$, the Lefschetz number of $\varphi$ is $\sum_{p=0}^{m} (-1)^p \operatorname{tr} f_p = \sum_{p=0}^{m} (-1)^p \sum_{\sigma \in K^{(p)}} f_p(e_\sigma)(\sigma)$. (ii) If $f : K \to K$ is a simplicial map, the Lefschetz number of $X_f$ is $\sum_{p=0}^{m} (-1)^p \sum_{\sigma \in K^{(p)}} (f_\#)_p(e_\sigma)(\sigma)$.
6. There is exactly one integer $a$ such that, for every field $F$, the Lefschetz number of $\varphi$ with coefficients in $F$ is $a \cdot 1$. With coefficients in $\mathbb{R}$ it is $a$ itself. Hence if the Lefschetz number is nonzero over some field, it is nonzero over $\mathbb{R}$.
7. If $K$ is acyclic over $F$, the Lefschetz number of $\varphi$ with coefficients in $F$ is $1$. If $X_K$ is contractible, this holds for every field $F$.
:::

## 직관

연속함수 $\varphi : X_K \to X_K$는 차원마다 선형사상 하나씩을 줍니다. 레프셰츠 수는 이 선형사상들을 체의 원소 하나로 줄인 것입니다. 대각합을 쓰는 까닭은 기저를 고르지 않아도 정해지고, 단체를 하나씩 보며 셈할 수 있기 때문입니다. 부호를 바꾸어 더하면 호몰로지를 구하지 않고 사슬군의 대각합으로 셈할 수 있습니다. 이것이 [[hopf-trace-formula|호프 대각합 공식]]입니다.

항등함수에서는 차원 $p$의 대각합이 $H_p(K; F)$의 차원을 체 안에서 읽은 것이므로, 레프셰츠 수는 오일러 지표를 체 안에서 읽은 것이 됩니다. 그래서 레프셰츠 수는 오일러 지표를 항등함수가 아닌 함수로 넓힌 것으로 볼 수 있습니다.

(5)를 보면 레프셰츠 수가 재는 것이 드러납니다. $f_p(e_\sigma)(\sigma)$는 잘게 나눈 $\sigma$의 조각들이 $g$에 의해 $\sigma$ 위에 다시 놓이는 횟수를 방향까지 따져 센 정수를 체에서 읽은 것입니다. 어떤 단체도 자신 위에 놓이지 않으면 합은 $0$입니다.

계수 체를 바꾸면 수도 달라지지만 달라지는 방법은 정해져 있습니다. (5)의 대각성분이 모두 정수에서 나오므로, 체마다 다른 수는 정수 하나를 각 체에서 읽은 것입니다. 표수가 $q$인 체에서는 $q$의 배수가 $0$으로 보입니다.

## 증명

:::idea
(5)의 (i)은 연속함수가 유도하는 준동형을 단체 근사로 나타낸 식에 호프 대각합 공식을 쓴 것이다. (4)는 정사각행렬이 아닌 두 행렬의 곱의 순서를 바꾸어도 대각합이 같다는 사실에서 나온다. (6)은 $\lambda^{K,N}$과 $g_\#$가 모든 계수에서 같은 정수를 성분으로 갖는다는 것이고, (7)은 $H_0$에서 계수의 합이 보존된다는 것이다.
:::

:::hint
(4)에서 $S = H_p^{K,L}(\alpha)$, $T = H_p^{L,K}(\gamma)$로 두고 기저를 잡으면 $T \circ S$와 $S \circ T$의 행렬은 무엇입니까?
:::

:::hint
(6)에서 정수 계수의 사슬 $c$의 값을 하나하나 $F$로 옮긴 사슬을 $\bar{c}$라 하십시오. $\overline{\lambda^{K,1}(c)}$와 $\lambda^{K,1}(\bar{c})$를 비교해 보십시오.
:::

:::proof
$n = |V(K)|$이고 $p \ge n$이면, $p$-단체는 원소가 $p + 1$개인 $V(K)$의 부분집합이므로 $K^{(p)} = \emptyset$이다. $K^{(p)} = \emptyset$이면 [[simplicial-homology|단체 호몰로지]]의 (3)에 의해 $H_p(K; F)$는 영공간이고 $\operatorname{tr} H_p^{K,K}(\varphi) = 0$이다. 이것을 (가)라 하자.

**(1)의 증명.** (가)에 의해 두 합 가운데 한쪽에만 있는 항은 모두 $0$이다.

**(2)의 증명.** [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 모든 $p$에서 $H_p^{K,K}(\varphi) = H_p^{K,K}(\psi)$이다.

**(5)의 증명.** (i) 연속함수가 유도하는 준동형의 (2)에 의해 모든 $p$에서 $H_p^{K,K}(\varphi) = H_p(f)$이다. $f$는 $C(K; F)$에서 $C(K; F)$로의 사슬 사상이므로, (1)과 [[hopf-trace-formula|호프 대각합 공식]]의 (2), (1)에 의해 두 식을 차례로 얻는다. (ii) 연속함수가 유도하는 준동형의 (3)의 (i)에 의해 $H_p^{K,K}(X_f) = H_p(f_\#)$이고, 호프 대각합 공식의 (2)와 (1)을 사슬 사상 $f_\#$에 쓴다.

**(3)의 증명.** (i) 연속함수가 유도하는 준동형의 (3)의 (ii)에 의해 $H_p^{K,K}(i_{X_K})$는 항등함수이고, 체 위의 선형사상의 대각합의 (3)의 (iii)에 의해 그 대각합은 $\dim_F H_p(K; F) \cdot 1$이다. (1)의 $m$을 하나 잡으면 호프 대각합 공식의 (3)에 의해 레프셰츠 수는 $\sum_{p=0}^{m} (-1)^p\,|K^{(p)}| \cdot 1$이고, 오일러 지표의 (1)에 의해 $\sum_{p=0}^{m} (-1)^p\,|K^{(p)}| = k$이다. 정수 $j$를 $j \cdot 1$로 보내는 함수는 환 준동형이므로([[restriction-of-scalars|스칼라의 제한]]의 (6)) 앞의 합은 $k \cdot 1$이다.

(ii) $\varphi$의 값을 $x_0$이라 하고 $v \in \operatorname{car}_K(x_0)$을 잡는다. 단체 근사의 (6)에 의해 모든 값이 $v$인 함수 $g : V(K) \to V(K)$는 $\varphi$의 $0$번 세분한 단체 근사이고, $\lambda^{K,0}$은 항등 사슬 사상이다. 그러므로 (5)의 (i)을 $f = g_\#$로 쓸 수 있다. $w \in V(K)$이면 단체 사상이 유도하는 사슬 사상의 (5)에 의해 $(g_\#)_0(e_{\{w\}}) = e_{\{v\}}$이므로 $p = 0$의 합에서 $\{v\}$의 항만 $1$이고 나머지는 $0$이다. $p \ge 1$이면 같은 항목의 (3)에 의해 $(g_\#)_p$는 영 준동형이다. 따라서 합은 $1$이다.

**(4)의 증명.** (i) $m$을 $p > m$인 모든 $p$에서 $K^{(p)} = L^{(p)} = \emptyset$이 되게 잡는다. $p$를 하나 정하고 $S = H_p^{K,L}(\alpha)$, $T = H_p^{L,K}(\gamma)$라 하자. [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (1)에 의해
$$
\begin{aligned}
H_p^{K,K}(\gamma \circ \alpha) &= T \circ S, \\
H_p^{L,L}(\alpha \circ \gamma) &= S \circ T
\end{aligned}
$$
이다. $H_p(K; F)$나 $H_p(L; F)$가 영공간이면 $S$와 $T$는 영사상이고, 두 합성도 영사상이어서 대각합이 둘 다 $0$이다. 그렇지 않으면 $H_p(K; F)$의 기저 $\mathcal{B}$와 $H_p(L; F)$의 기저 $\mathcal{C}$를 잡고 $A = [S]_{\mathcal{C}\mathcal{B}}$, $D = [T]_{\mathcal{B}\mathcal{C}}$라 하자. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)에 의해 $[T \circ S]_{\mathcal{B}} = DA$이고 $[S \circ T]_{\mathcal{C}} = AD$이며, [[trace-over-a-field|체 위의 대각합]]의 (3)에 의해 $\operatorname{tr}(DA) = \operatorname{tr}(AD)$이다. 따라서 모든 $p$에서 두 대각합이 같고, (1)에 의해 레프셰츠 수가 같다.

(ii) (i)을 $\alpha = \theta \circ \varphi$, $\gamma = \theta^{-1}$에 쓰면 $\gamma \circ \alpha = \varphi$이고 $\alpha \circ \gamma = \theta \circ \varphi \circ \theta^{-1}$이다. 

(iii) $\theta = \theta_2 \circ \theta_1^{-1} : X_K \to X_L$은 위상동형사상이다. $\varphi = \theta_1 \circ h \circ \theta_1^{-1}$로 두면 $\theta \circ \varphi \circ \theta^{-1} = \theta_2 \circ h \circ \theta_2^{-1}$이므로 (ii)이다.

**(6)의 증명.** *첫째, 정수에서 옮기기.* $J$가 단체 복합체이고 $c \in C_p(J; \mathbb{Z})$이면, $\sigma \in J^{(p)}$에서의 값이 $c(\sigma) \cdot 1$인 $F$ 계수의 $p$-사슬을 $\bar{c}$로 쓴다. 정수 $j$를 $j \cdot 1$로 보내는 함수가 환 준동형이므로 $\overline{c + c'} = \bar{c} + \overline{c'}$이고, 정수 $j$에서 $\overline{jc} = (j \cdot 1)\bar{c}$이며, $\overline{e_\sigma} = e_\sigma$이다. 이제 사슬 사상 $\lambda^J$와, 단체 사상 $h : J \to J'$의 $h_\#$에서
$$
\begin{aligned}
\overline{\lambda^J_p(c)} &= \lambda^J_p(\bar{c}), \\
\overline{(h_\#)_p(c)} &= (h_\#)_p(\bar{c})
\end{aligned}
$$
임을 보인다. 왼쪽의 사슬 사상은 $\mathbb{Z}$ 계수, 오른쪽의 것은 $F$ 계수이다. $p < 0$이면 모두 $0$이다. $p \ge 0$이고 $c = e_\sigma$이면, [[subdivision-chain-map|세분 사슬 사상]]의 (3)의 식과 $(h_\#)_p$의 정의의 식은 두 계수에서 똑같이 $e_\tau$들에 $1$이나 $-1$을 곱해 더한 것이거나 $0$이고, 부호는 꼭짓점의 차례로 정해져 계수에 따르지 않는다. 그러므로 두 등식이 성립한다. 일반의 $c$는 $\sum_{\sigma} c(\sigma)e_\sigma$이고([[chain-group|사슬군]]의 (2)) 등식의 양변이 합과 정수배를 보존하므로, 두 등식은 모든 $c$에서 성립한다. $\lambda^{K,N+1} = \lambda^{\operatorname{Sd}^N K} \circ \lambda^{K,N}$이고 $\lambda^{K,0}$이 항등 사슬 사상이므로, $N$에 대한 귀납법에 의해 $\overline{\lambda^{K,N}_p(c)} = \lambda^{K,N}_p(\bar{c})$이다.

*둘째, 정수 $a$.* [[simplicial-approximation-theorem|단체 근사 정리]]의 (2)에 의해 $\varphi$의 단체 근사가 있다. 그 하나 $(N, g)$를 잡고 $m = n - 1$로 둔다. $p$와 $\sigma \in K^{(p)}$에 대하여 $\mathbb{Z}$ 계수에서 셈한 $(g_\# \circ \lambda^{K,N})_p(e_\sigma)$의 $\sigma$에서의 값을 $a_\sigma$라 하고
$$
a = \sum_{p=0}^{m} (-1)^p \sum_{\sigma \in K^{(p)}} a_\sigma
$$
로 둔다. $(N, g)$는 체 $F$와 무관하게 잡은 것이다. 첫째 단계에 의해 $F$ 계수에서 셈한 값은 $a_\sigma \cdot 1$이므로, (5)의 (i)에 의해 $F$ 계수 레프셰츠 수는 $a \cdot 1$이다.

*셋째, 하나뿐이다.* $F = \mathbb{R}$이면 $a \cdot 1$은 실수로 본 $a$이다. 따라서 정수 $a'$도 모든 체에서 같은 성질을 가지면 $a' = a$이다. 어떤 체 $F$에서 $a \cdot 1 \ne 0$이면 $a \ne 0$이므로 $\mathbb{R}$ 계수 레프셰츠 수도 $0$이 아니다.

**(7)의 증명.** $K$가 $F$ 계수로 비순환이라 하자. 비순환의 정의에 의해 $K \ne \emptyset$이다. 꼭짓점 $v \in V(K)$를 하나 잡고 $B = B_0(K; F)$라 하자. 첨가 사상과 축약 호몰로지의 (4)에 의해 $p \ge 1$이면 $H_p(K; F)$는 영공간이고, $r$을 $r e_{\{v\}} + B$로 보내는 $\varphi_v : F \to H_0(K; F)$는 동형사상이다. 따라서 $\dim_F H_0(K; F) = 1$이고, 모든 원소는 $r e_{\{v\}} + B$의 꼴이다. $H_0^{K,K}(\varphi)(r e_{\{v\}} + B) = r' e_{\{v\}} + B$라 하자. 연속함수가 유도하는 준동형의 (6)의 (i)에 의해 $\varepsilon^K(r' e_{\{v\}}) = \varepsilon^K(r e_{\{v\}})$, 곧 $r' = r$이다. 그러므로 $H_0^{K,K}(\varphi)$는 항등함수이고 그 대각합은 $1$이다. $p \ge 1$의 대각합은 $0$이므로 레프셰츠 수는 $1$이다.

$X_K$가 축약가능하면 [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]의 (5)에 의해 $K$는 모든 체 $F$에서 $F$ 계수로 비순환이다.
:::

## 예시와 반례

:::example[두 바퀴 도는 함수의 대각성분]
$P$를 $\{0, 1, 2\}$ 위의 [[simplicial-complex-examples|단체의 둘레]]라 하고, [[simplicial-approximation-examples|단체 근사의 예]]의 (2)의 단체 사상 $g : \operatorname{Sd} P \to P$와 연속함수 $\varphi = X_g \circ \beta_P^{-1}$을 봅시다. $g$는 $1, 5, 4, 20, 16, 17$을 차례로 $0, 1, 2, 0, 1, 2$로 보내고, $\varphi$의 $1$번 세분한 단체 근사입니다. $f = g_\# \circ \lambda^P$의 대각성분을 셈합니다.

꼭짓점 $0, 1, 2$의 번호는 $1, 4, 16$이므로 $f_0$은 $e_{\{0\}}$을 $e_{\{0\}}$으로, $e_{\{1\}}$을 $e_{\{2\}}$로, $e_{\{2\}}$를 $e_{\{1\}}$로 보냅니다. 따라서 $\operatorname{tr} f_0 = 1$입니다. 변에서는 [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해
$$
\begin{aligned}
\lambda^P_1(e_{\{0,1\}}) &= e_{\{1,5\}} - e_{\{4,5\}}, \\
\lambda^P_1(e_{\{1,2\}}) &= e_{\{4,20\}} - e_{\{16,20\}}, \\
\lambda^P_1(e_{\{0,2\}}) &= e_{\{1,17\}} - e_{\{16,17\}}
\end{aligned}
$$
이고, 여기에 $(g_\#)_1$을 쓰면
$$
\begin{aligned}
f_1(e_{\{0,1\}}) &= e_{\{0,1\}} + e_{\{1,2\}}, \\
f_1(e_{\{1,2\}}) &= e_{\{0,1\}} - e_{\{0,2\}}, \\
f_1(e_{\{0,2\}}) &= e_{\{0,2\}} - e_{\{1,2\}}
\end{aligned}
$$
입니다. 대각성분은 차례로 $1, 0, 1$이므로 $\operatorname{tr} f_1 = 1 + 1$입니다. (5)의 (i)에 의해 $\varphi$의 레프셰츠 수는 $1 - (1 + 1) = -1$입니다. $1$번째 호몰로지의 순환을 찾지 않고 얻은 값입니다. (6)의 정수는 $a = -1$이고, 이 함수의 레프셰츠 수는 어떤 체에서도 $0$이 아닙니다.
:::

:::counterexample[레프셰츠 수는 같지만 호모토픽하지 않은 두 함수]
$K = \{\{1\}, \{2\}, \{3\}\}$이라 합시다. $1$을 그대로 두고 $2$와 $3$을 맞바꾸는 단체 사상 $f$의 $X_f$는, (5)의 (ii)에 의해 레프셰츠 수가 $1$입니다. 자신으로 가는 단체가 $\{1\}$뿐이기 때문입니다. 모든 점을 $e_{K,1}$로 보내는 상수함수의 레프셰츠 수도 (3)의 (ii)에 의해 $1$입니다. 그러나 $K$에 변이 없어 $B_0(K; F) = \{0\}$이고, $H_0(K; F)$에서 $e_{\{2\}}$의 류를 $X_f$는 $e_{\{3\}}$의 류로, 상수함수는 $e_{\{1\}}$의 류로 보냅니다. 유도하는 준동형이 다르므로 [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 두 함수는 호모토픽하지 않습니다. (2)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[꼭짓점을 공유하는 두 삼각형의 둘레를 맞바꾸면 레프셰츠 수는 얼마인가?]
$\{0, 1, 2\}$ 위의 단체의 둘레와 $\{0, 3, 4\}$ 위의 단체의 둘레의 합집합을 $W$라 하고, $f$가 $0$을 그대로 두고 $1$과 $3$을, $2$와 $4$를 맞바꾼다고 합시다. $X_f$의 레프셰츠 수는 얼마입니까?

---

$1$입니다. 자신으로 가는 꼭짓점은 $\{0\}$뿐이고, 변은 여섯 개 모두 다른 삼각형의 변으로 갑니다. $W$에는 $p \ge 2$인 $p$-단체가 없으므로 (5)의 (ii)의 합은 $1 - 0 = 1$입니다.
:::

:::check[ℤ₂ 계수 레프셰츠 수가 1이면 ℝ 계수 레프셰츠 수에 대하여 무엇을 알 수 있는가?]
$\varphi : X_K \to X_K$가 연속이고 $\mathbb{Z}_2$ 계수 레프셰츠 수가 $1$이라고 합시다.

---

홀수인 정수라는 것을 알 수 있습니다. (6)의 정수 $a$는 체 $\mathbb{Z}_2$([[integers-modulo-n|법 2의 정수]])에서 $a \cdot 1 = 1$이므로 홀수이고, $\mathbb{R}$ 계수 레프셰츠 수는 $a$입니다. 특히 $0$이 아닙니다. 어떤 홀수인지는 이것만으로 정해지지 않습니다. 상수함수에서는 $1$이고 위의 두 바퀴 도는 함수에서는 $-1$입니다.
:::

:::check[꽉 찬 단체의 실현에서 자신으로 가는 연속함수의 레프셰츠 수는?]
$K$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합 위의 [[simplicial-complex-examples|꽉 찬 단체]]라고 합시다.

---

언제나 $1$입니다. [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)의 (iii)에 의해 $X_K$는 축약가능하므로 (7)을 쓸 수 있습니다. 항등함수에서는 $K$의 오일러 지표가 $1$이라는 것과 맞습니다.
:::
