---
title: 영역 위의 초등함수
title_en: Elementary Functions on a Region
aliases: [초등함수, 초등 확대, 미분체의 초등 확대, 일반화된 초등함수, elementary function, elementary extension of differential fields, generalized elementary function]
kind: definition
field: field-theory
msc: ["12H05", "30D30"]
level: undergrad
summary: 미분체에 대수적 원소, 로그, 지수를 하나씩 유한 번 붙여 얻는 확대체를 초등 확대라 하고, 유리함수체의 초등 확대에 속하는 유리형 함수를 초등함수라 한다. 초등함수 전체는 미분 부분체이고 지수, 로그, 대수방정식의 근, 제한에 닫혀 있다.
requires: [field-of-meromorphic-functions, zero-derivative-on-a-region, complex-derivative-rules, complex-exponential-function, derivative-of-complex-exponential, principal-logarithm, holomorphic-logarithm-and-roots, derivation-of-a-ring, differential-homomorphism, derivations-on-a-rational-function-field, derivation-on-a-finite-extension, algebraic-element-and-minimal-polynomial, evaluation-homomorphism, characteristic-of-a-ring, subfield]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.2.2절 Generalized elementary extensions, Definition 2.1, p.4; 2.2.3절 Functional differential fields and their extensions, p.5; 2.2.5절 Generalized elementary functions, Definition 2.6, Theorem 2.1, p.7"
    checked: original
    note: "출처의 확대는 탑의 마지막 체에 포함되기만 하면 되고, 여기서는 탑의 마지막 체 자신을 초등 확대라 한다. 출처는 여러 값 함수를 다루고 초등함수를 기본 함수와 연산의 목록으로 정한 뒤 확대체로 정한 것과 같다고 한다. 여기서는 한 영역 위의 한 값 유리형 함수로 좁히고 확대체로 정한 것을 정의로 삼는다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "1절 Introduction, p.1"
    checked: original
    note: "대수적인 원소, 로그, 지수를 하나씩 붙이는 탑으로 초등 확대를 정하는 것이 이 정의이다. 로그와 지수를 미분의 등식으로 정하는 것도 같다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분체, 미분 부분체, 미분 확대체는 [[derivation-of-a-ring|환의 미분]], 원소를 붙인 체 $K(t)$는 [[derivations-on-a-rational-function-field|유리함수체의 미분]], 대수적은 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이다. 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이고, 미분체 $\operatorname{Mer}(G)$, 좌표함수 $z$, 미분 부분체 $\mathbb{C}(z)$, 제한 $f|_{G_1}$은 [[field-of-meromorphic-functions|유리형 함수의 체]]의 것이다. 정칙 로그는 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 거듭제곱근]], $\exp$는 [[complex-exponential-function|복소 지수함수]]이다.

**초등 확대.** $K$가 [[characteristic-of-a-ring|표수]] $0$인 미분체이고 $L$이 $K$의 미분 확대체라 하자. $L$이 $K$의 **초등 확대**(elementary extension)인 것은 정확히, 정수 $n \ge 0$과 $L$의 부분체의 열
$$
K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_n = L
$$
과 $t_1, \dots, t_n \in L$이 있어, 모든 $i = 1, \dots, n$에서 $K_i = K_{i-1}(t_i)$이고 다음 가운데 하나가 성립할 때이다.

- (가) (대수적) $t_i$가 $K_{i-1}$ 위에서 대수적이다.
- (나) (로그) $0$이 아닌 $u \in K_{i-1}$가 있어 $t_i' = \dfrac{u'}{u}$이다.
- (다) (지수) $t_i \ne 0$이고 $u \in K_{i-1}$가 있어 $\dfrac{t_i'}{t_i} = u'$이다.

이런 열과 $t_1, \dots, t_n$을 $K$에서 $L$로 가는 **초등 확대의 탑**이라 한다. $n = 0$이면 $L = K$이다. 모형 이론에서 구조의 초등 부분구조를 거꾸로 말한 초등 확대와는 다른 말이다.

**초등함수.** $G$가 비어 있지 않은 영역이라 하자. $f \in \operatorname{Mer}(G)$가 **$G$ 위의 초등함수**(elementary function on $G$)인 것은 정확히, $f \in L$인 $\operatorname{Mer}(G)$의 미분 부분체 $L$로서 $\mathbb{C}(z)$의 초등 확대인 것이 있을 때이다. $G$ 위의 초등함수 전체의 집합을 $\operatorname{Elem}(G)$로 쓴다.

다음이 성립한다. (1)–(4)에서 $G$는 비어 있지 않은 영역이다.

1. (**초등함수의 체**)
   - (i) $f_1, \dots, f_k \in \operatorname{Elem}(G)$이면($k \ge 1$), $f_1, \dots, f_k$를 모두 원소로 갖는 $\operatorname{Mer}(G)$의 미분 부분체로서 $\mathbb{C}(z)$의 초등 확대인 것이 있다.
   - (ii) $\operatorname{Elem}(G)$는 $\mathbb{C}(z)$를 포함하는 $\operatorname{Mer}(G)$의 미분 부분체이다. 곧 초등함수의 합, 차, 곱, 몫(분모는 $0$이 아닌 원소), 도함수는 초등함수이다.
2. (**지수, 로그, 대수방정식의 근**) $f \in \operatorname{Elem}(G)$라 하자.
   - (i) $f$가 $G$에서 정칙이면 $\exp \circ f$는 $G$ 위의 초등함수이다.
   - (ii) $f$가 $G$에서 정칙이고 값 $0$을 갖지 않으며 $\ell : G \to \mathbb{C}$가 $f$의 정칙 로그이면, $\ell$은 $G$ 위의 초등함수이다.
   - (iii) $P$가 계수가 $\operatorname{Elem}(G)$에 속하는 $0$이 아닌 다항식이고 $g \in \operatorname{Mer}(G)$가 $P(g) = 0$을 만족하면, $g$는 $G$ 위의 초등함수이다. 특히 $n$이 자연수이고 $g^n = f$이면 $g$는 초등함수이다.
   - (iv) $g \in \operatorname{Mer}(G)$라 하자. $f \ne 0$이고 $g' = \dfrac{f'}{f}$이면 $g$는 초등함수이다. $g \ne 0$이고 $\dfrac{g'}{g} = f'$이면 $g$는 초등함수이다.
3. (**제한**) $G_1$이 비어 있지 않은 영역이고 $G_1 \subseteq G$이며 $f \in \operatorname{Elem}(G)$이면 $f|_{G_1} \in \operatorname{Elem}(G_1)$이다.
4. (**밑체를 넓혀도 같다**) $K$가 $\operatorname{Mer}(G)$의 미분 부분체이고 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$라 하자. $f \in \operatorname{Mer}(G)$가 $G$ 위의 초등함수인 것은 정확히, $f \in L$인 $\operatorname{Mer}(G)$의 미분 부분체 $L$로서 $K$의 초등 확대인 것이 있을 때이다. $K$가 $\mathbb{C}(z)$에 유한 개의 원소를 붙인 체일 필요는 없다.
5. (**탑을 잇고 옮기기**) $K$가 표수 $0$인 미분체이고 $E$가 $K$의 미분 확대체라 하자.
   - (i) $E$의 부분체의 열 $K = K_0 \subseteq \cdots \subseteq K_n$과 $t_1, \dots, t_n \in E$가 모든 $i$에서 $K_i = K_{i-1}(t_i)$이고 (가), (나), (다) 가운데 하나를 만족하면, 모든 $K_i$는 $E$의 미분 부분체이고 $K$의 초등 확대이다.
   - (ii) $K \subseteq L \subseteq M$이 $E$의 미분 부분체이고 $L$이 $K$의, $M$이 $L$의 초등 확대이면, $M$은 $K$의 초등 확대이다.
   - (iii) $L$과 $F$가 $K$를 포함하는 $E$의 미분 부분체이고 $L$이 $K$의 초등 확대라 하자. $L$로 가는 탑의 원소가 $t_1, \dots, t_n$이면, $F(t_1, \dots, t_n)$은 $F$의 초등 확대인 $E$의 미분 부분체이고 $L$을 포함한다.
   - (iv) $\varphi : E \to E_1$이 미분체 사이의 미분 준동형이고 $L$이 $K$의 초등 확대인 $E$의 미분 부분체이면, $\varphi(L)$은 $\varphi(K)$의 초등 확대이다.
:::

:::english
Differential fields, differential subfields and differential extension fields are those of derivations of a ring, $K(t)$ is the field obtained by adjoining elements, and algebraic elements have their usual meaning. Regions, the differential field $\operatorname{Mer}(G)$, the coordinate function $z$, the differential subfield $\mathbb{C}(z)$ and the restriction $f|_{G_1}$ are those of the field of meromorphic functions. Holomorphic logarithms are those of the item on holomorphic logarithms and roots, and $\exp$ is the complex exponential function.

**Elementary extensions.** Let $K$ be a differential field of characteristic $0$ and $L$ a differential extension field of $K$. $L$ is an **elementary extension** of $K$ exactly when there are an integer $n \ge 0$, a sequence of subfields
$$
K = K_0 \subseteq K_1 \subseteq \cdots \subseteq K_n = L
$$
of $L$ and $t_1, \dots, t_n \in L$ such that for every $i = 1, \dots, n$ we have $K_i = K_{i-1}(t_i)$ and one of the following holds.

- (a) (Algebraic) $t_i$ is algebraic over $K_{i-1}$.
- (b) (Logarithm) There is a nonzero $u \in K_{i-1}$ with $t_i' = \dfrac{u'}{u}$.
- (c) (Exponential) $t_i \ne 0$ and there is $u \in K_{i-1}$ with $\dfrac{t_i'}{t_i} = u'$.

Such a sequence together with $t_1, \dots, t_n$ is called a **tower of elementary extensions** from $K$ to $L$. If $n = 0$ then $L = K$. This is a different notion from the elementary extensions of model theory, where the larger structure is called an elementary extension of an elementary substructure.

**Elementary functions.** Let $G$ be a nonempty region. $f \in \operatorname{Mer}(G)$ is an **elementary function on $G$** exactly when there is a differential subfield $L$ of $\operatorname{Mer}(G)$ with $f \in L$ which is an elementary extension of $\mathbb{C}(z)$. The set of all elementary functions on $G$ is denoted $\operatorname{Elem}(G)$.

The following hold. In (1)–(4), $G$ is a nonempty region.

1. (**The field of elementary functions**)
   - (i) If $f_1, \dots, f_k \in \operatorname{Elem}(G)$ ($k \ge 1$), then there is a differential subfield of $\operatorname{Mer}(G)$ which is an elementary extension of $\mathbb{C}(z)$ and has all of $f_1, \dots, f_k$ as elements.
   - (ii) $\operatorname{Elem}(G)$ is a differential subfield of $\operatorname{Mer}(G)$ containing $\mathbb{C}(z)$. That is, sums, differences, products, quotients (by nonzero elements) and derivatives of elementary functions are elementary.
2. (**Exponentials, logarithms and roots of algebraic equations**) Let $f \in \operatorname{Elem}(G)$.
   - (i) If $f$ is holomorphic on $G$, then $\exp \circ f$ is an elementary function on $G$.
   - (ii) If $f$ is holomorphic on $G$ and does not take the value $0$, and $\ell : G \to \mathbb{C}$ is a holomorphic logarithm of $f$, then $\ell$ is an elementary function on $G$.
   - (iii) If $P$ is a nonzero polynomial with coefficients in $\operatorname{Elem}(G)$ and $g \in \operatorname{Mer}(G)$ satisfies $P(g) = 0$, then $g$ is an elementary function on $G$. In particular, if $n$ is a natural number and $g^n = f$, then $g$ is elementary.
   - (iv) Let $g \in \operatorname{Mer}(G)$. If $f \ne 0$ and $g' = \dfrac{f'}{f}$, then $g$ is elementary. If $g \ne 0$ and $\dfrac{g'}{g} = f'$, then $g$ is elementary.
3. (**Restriction**) If $G_1$ is a nonempty region, $G_1 \subseteq G$ and $f \in \operatorname{Elem}(G)$, then $f|_{G_1} \in \operatorname{Elem}(G_1)$.
4. (**Enlarging the base field changes nothing**) Let $K$ be a differential subfield of $\operatorname{Mer}(G)$ with $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$. Then $f \in \operatorname{Mer}(G)$ is an elementary function on $G$ exactly when there is a differential subfield $L$ of $\operatorname{Mer}(G)$ with $f \in L$ which is an elementary extension of $K$. The field $K$ need not be obtained from $\mathbb{C}(z)$ by adjoining finitely many elements.
5. (**Joining and moving towers**) Let $K$ be a differential field of characteristic $0$ and $E$ a differential extension field of $K$.
   - (i) If a sequence $K = K_0 \subseteq \cdots \subseteq K_n$ of subfields of $E$ and $t_1, \dots, t_n \in E$ satisfy, for every $i$, $K_i = K_{i-1}(t_i)$ and one of (a), (b), (c), then every $K_i$ is a differential subfield of $E$ and an elementary extension of $K$.
   - (ii) If $K \subseteq L \subseteq M$ are differential subfields of $E$, $L$ is an elementary extension of $K$ and $M$ is an elementary extension of $L$, then $M$ is an elementary extension of $K$.
   - (iii) Let $L$ and $F$ be differential subfields of $E$ containing $K$, and let $L$ be an elementary extension of $K$. If $t_1, \dots, t_n$ are the elements of a tower to $L$, then $F(t_1, \dots, t_n)$ is a differential subfield of $E$ which is an elementary extension of $F$ and contains $L$.
   - (iv) If $\varphi : E \to E_1$ is a differential homomorphism between differential fields and $L$ is a differential subfield of $E$ which is an elementary extension of $K$, then $\varphi(L)$ is an elementary extension of $\varphi(K)$.
:::

## 직관

초등함수를 "우리가 아는 함수로 적은 식"이라고 하면 무엇이 초등함수가 아닌지 증명할 수 없습니다. 여기서는 식을 만드는 과정을 체를 한 층씩 쌓는 과정으로 바꿉니다. 바닥은 유리함수의 체 $\mathbb{C}(z)$이고, 층마다 원소 하나를 붙입니다. 붙일 수 있는 것은 이미 있는 함수를 계수로 하는 대수방정식의 근, 이미 있는 함수의 로그, 이미 있는 함수의 지수뿐입니다. 예를 들어 $\exp(z^2)\operatorname{Log}z$는 $\mathbb{C}(z)$에 $\exp(z^2)$을 붙이고 그 위에 $\operatorname{Log} z$를 붙인 체에 있습니다.

로그와 지수는 값이 아니라 미분의 등식으로만 알아봅니다. (나)를 만족하는 $t$에 상수를 더해도 (나)가 성립하고, (다)를 만족하는 $t$에 $0$이 아닌 상수를 곱해도 (다)가 성립합니다. 그래서 이 정의는 "$u$의 로그"가 아니라 "$u$의 로그에 상수를 더한 것"을 뜻합니다. $\mathbb{C}(z)$가 상수를 모두 가지고 있으므로 초등함수의 범위는 이것 때문에 달라지지 않습니다.

사인과 코사인은 목록에 없지만 빠진 것이 아닙니다. 복소수를 쓰면 지수함수의 일차결합이 됩니다. 거꾸로 이 정의는 대수방정식의 근이 거듭제곱근으로 적히는지를 묻지 않습니다. 적히지 않는 근도 받아들입니다. 어떤 함수가 이렇게 넓은 뜻으로도 초등함수가 아니라면, 좁은 뜻으로는 더욱 아닙니다.

함수가 어디에서 정의되는지도 정의의 일부입니다. $\operatorname{Mer}(G)$ 안에서만 원소를 붙이므로, $G$ 전체에서 한 값으로 정해지지 않는 로그나 제곱근은 $G$ 위의 초등함수가 될 수 없습니다. 작은 영역으로 옮기면 붙일 수 있는 것이 늘어납니다.

## 증명

:::idea
모든 것이 (5)에서 나온다. 탑의 조건 (가)–(다)는 아래층이 커져도 그대로 성립하므로, 한 탑의 원소를 다른 체 위에 차례로 다시 붙일 수 있다. 두 초등함수의 탑을 이렇게 이으면 둘을 함께 담는 탑이 된다.
:::

:::hint
$t$가 (나)를 만족하면 $K(t)$가 미분 부분체라는 것은 $t' \in K(t)$만 확인하면 됩니다. (가)와 (다)에서도 그렇습니까?
:::

:::hint
$L_1$과 $L_2$가 $\mathbb{C}(z)$의 초등 확대이면 $L_1$의 탑의 원소를 $L_2$ 위에 붙여 보세요.
:::

:::hint
(4)에서는 $K$의 초등 확대의 탑을 따라 올라가며 각 층이 $\operatorname{Elem}(G)$의 부분집합임을 보이세요.
:::

:::proof
(5)를 먼저 증명한다. "유리함수체 (n)"은 [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 번호이다. $E$와 그 부분체의 표수는 모두 $0$이다.

**5의 증명.** (i) $i$에 대한 귀납법이다. $K_0 = K$는 $E$의 미분 부분체이다. $K_{i-1}$이 $E$의 미분 부분체라 하자. (가)이면 [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (2)의 (i)에 의해 $K_i = K_{i-1}(t_i)$는 미분 부분체이다. (나)이면 $u, u' \in K_{i-1}$이므로 $t_i' \in K_{i-1}$이고, (다)이면 $t_i' = u't_i \in K_i$이다. 두 경우 모두 유리함수체 (5)의 (ii)에 의해 $K_i$는 미분 부분체이다. 앞의 $i$단계까지가 $K$에서 $K_i$로 가는 탑이다.

(ii) $L$로 가는 탑 뒤에 $L$에서 $M$으로 가는 탑을 이어 붙이면 $K$에서 $M$으로 가는 탑이다. 조건 (가)–(다)는 $K_{i-1}$, $t_i$와 $E$의 미분으로만 적혀 있기 때문이다.

(iii) $K = K_0 \subseteq \cdots \subseteq K_n = L$이 $t_1, \dots, t_n$의 탑이라 하자. $F_i = F(t_1, \dots, t_i)$, $F_0 = F$로 두면 유리함수체 (1)에 의해 $F_i = F_{i-1}(t_i)$이다. $K_0 \subseteq F_0$이고, $K_{i-1} \subseteq F_{i-1}$이면 $K_i = K_{i-1}(t_i) \subseteq F_i$이므로 모든 $i$에서 $K_i \subseteq F_i$이다. $t_i$가 $K_{i-1}$ 위에서 대수적이면 더 큰 체 $F_{i-1}$ 위에서도 대수적이고, (나)나 (다)의 $u \in K_{i-1}$는 $F_{i-1}$의 원소이다. 따라서 $F_0 \subseteq \cdots \subseteq F_n$은 (i)의 가정을 $K$ 대신 $F$로 만족하고, $F_n$은 $F$의 초등 확대인 $E$의 미분 부분체이다. $L = K_n \subseteq F_n$이다.

(iv) [[differential-homomorphism|미분체의 준동형]]의 (1)의 (ii)에 의해 $\varphi$는 단사이고 미분 부분체를 미분 부분체로 보낸다. 유리함수체 (1)에 의해 $K_i$의 원소는 $t_i$의 $K_{i-1}$ 위의 다항식의 몫이므로 $\varphi(K_i) = \varphi(K_{i-1})(\varphi(t_i))$이다. $t_i$가 $0$이 아닌 $f \in K_{i-1}[X]$의 근이면 $\varphi(t_i)$는 계수를 $\varphi$로 옮긴 다항식의 근이고([[evaluation-homomorphism|대입 준동형]]의 (5)), $\varphi$가 단사이므로 이 다항식은 $0$이 아니다. (나)와 (다)의 등식은 $\varphi$가 미분과 교환하므로 $\varphi(t_i)$와 $\varphi(u)$의 등식으로 바뀌고, $u \ne 0$이면 $\varphi(u) \ne 0$이며 $t_i \ne 0$이면 $\varphi(t_i) \ne 0$이다.

**1의 증명.** (i) $k$에 대한 귀납법이다. $k = 1$은 정의이다. $f_1, \dots, f_{k-1}$을 원소로 갖는 $\mathbb{C}(z)$의 초등 확대 $F$와 $f_k \in L$인 초등 확대 $L$이 있다고 하자. (5)의 (iii)을 $K = \mathbb{C}(z)$, $E = \operatorname{Mer}(G)$에서 쓰면 $F$와 $L$을 포함하는 $F$의 초등 확대 $M \subseteq \operatorname{Mer}(G)$가 있고, (5)의 (ii)에 의해 $M$은 $\mathbb{C}(z)$의 초등 확대이다.

(ii) $\mathbb{C}(z)$는 $n = 0$인 탑으로 자신의 초등 확대이므로 $\mathbb{C}(z) \subseteq \operatorname{Elem}(G)$이다. $f_1, f_2 \in \operatorname{Elem}(G)$이면 (i)의 $M$이 둘을 원소로 갖고, $M$은 미분 부분체이므로 $f_1 - f_2$, $f_1 f_2$, $f_1'$과 $f_2 \ne 0$일 때의 $f_1 f_2^{-1}$은 $M$의 원소, 따라서 초등함수이다.

**2의 증명.** (iii) $P$의 $0$이 아닌 계수는 유한 개이고 하나 이상이다. (1)의 (i)에 의해 그것들을 모두 원소로 갖는 $\mathbb{C}(z)$의 초등 확대 $L \subseteq \operatorname{Mer}(G)$가 있다. $g$는 $L$ 위에서 대수적이므로 (5)의 (i)과 (ii)에 의해 $L(g)$는 $\mathbb{C}(z)$의 초등 확대이고 $g \in L(g)$이다. $g^n = f$이면 $P = X^n - f$를 쓴다.

(iv) $f \in L$인 $\mathbb{C}(z)$의 초등 확대 $L \subseteq \operatorname{Mer}(G)$를 잡는다. 첫 경우에 $g$는 $L$ 위에서 $u = f$로 (나)를, 둘째 경우에 (다)를 만족한다. (iii)과 같이 $L(g)$는 $\mathbb{C}(z)$의 초등 확대이다.

(i) $g = \exp \circ f$는 $G$ 위의 정칙함수이고 값 $0$을 갖지 않는다. 연쇄법칙([[complex-derivative-rules|복소 미분의 법칙]]의 (5))과 [[derivative-of-complex-exponential|복소 지수함수의 미분]]의 (1)에 의해 $g' = f'g$, 곧 $\dfrac{g'}{g} = f'$이므로 (iv)의 둘째 경우이다.

(ii) 정칙 로그와 정칙 거듭제곱근의 (1)의 (i)에 의해 $\ell' = \dfrac{f'}{f}$이다. $f$는 값 $0$을 갖지 않고 $G$가 비어 있지 않으므로 $f \ne 0$이다. (iv)의 첫 경우이다.

**3의 증명.** $f \in L$인 $\mathbb{C}(z)_G$의 초등 확대 $L \subseteq \operatorname{Mer}(G)$를 잡는다. [[field-of-meromorphic-functions|유리형 함수의 체]]의 (3)에 의해 제한 $\varphi : \operatorname{Mer}(G) \to \operatorname{Mer}(G_1)$은 미분 준동형이고, (4)에 의해 $\varphi(\mathbb{C}(z)_G) = \mathbb{C}(z)_{G_1}$이다. (5)의 (iv)에 의해 $\varphi(L)$은 $\mathbb{C}(z)_{G_1}$의 초등 확대이고 $f|_{G_1} \in \varphi(L)$이다.

**4의 증명.** $f$가 초등함수이면 $f \in L_0$인 $\mathbb{C}(z)$의 초등 확대 $L_0 \subseteq \operatorname{Mer}(G)$가 있다. (5)의 (iii)을 $F = K$로 쓰면 $L_0$을 포함하는 $K$의 초등 확대 $L \subseteq \operatorname{Mer}(G)$가 있고 $f \in L$이다.

거꾸로 $L \subseteq \operatorname{Mer}(G)$가 $K$의 초등 확대이고 $K = K_0 \subseteq \cdots \subseteq K_n = L$과 $t_1, \dots, t_n$이 그 탑이라 하자. $i$에 대한 귀납법으로 $K_i \subseteq \operatorname{Elem}(G)$를 보인다. $K_0 = K \subseteq \operatorname{Elem}(G)$이다. $K_{i-1} \subseteq \operatorname{Elem}(G)$라 하자. $t_i$가 (가)를 만족하면 (2)의 (iii)에 의해, (나)나 (다)를 만족하면 (2)의 (iv)에 의해 $t_i \in \operatorname{Elem}(G)$이다. $\operatorname{Elem}(G)$는 부분체이므로 $K_i = K_{i-1}(t_i) \subseteq \operatorname{Elem}(G)$이다. 따라서 $f \in L$이면 $f$는 초등함수이다.
:::

## 예시와 반례

:::example[여러 층을 쌓은 함수]
$\exp \circ \exp$는 $\mathbb{C}$ 위의 초등함수입니다. $t_1 = \exp$는 $\dfrac{t_1'}{t_1} = z'$을 만족하고, $t_2 = \exp \circ \exp$는 $\dfrac{t_2'}{t_2} = t_1'$을 만족합니다. 두 층의 탑은
$$
\mathbb{C}(z) \subseteq \mathbb{C}(z)(t_1) \subseteq \mathbb{C}(z)(t_1, t_2)
$$
입니다. 둘째 층의 $u$가 $t_1$이므로 $t_1$을 먼저 붙여 두어야 합니다.
:::

:::example[사인과 코사인]
$\dfrac{\exp(iz) + \exp(-iz)}{2}$와 $\dfrac{\exp(iz) - \exp(-iz)}{2i}$는 $\mathbb{C}(z)$에 $t = \exp(iz)$ 하나를 붙인 체의 원소 $\dfrac{t + t^{-1}}{2}$, $\dfrac{t - t^{-1}}{2i}$입니다. 따라서 둘 다 $\mathbb{C}$ 위의 초등함수이고, 둘의 몫도 $\mathbb{C}$ 위의 초등함수입니다. 몫은 극을 갖지만 $\operatorname{Mer}(\mathbb{C})$의 원소입니다.
:::

:::counterexample[초등함수의 원시함수가 같은 영역에 있다는 보장은 없다]
$\dfrac{1}{z}$은 $\mathbb{C} - \{0\}$ 위의 초등함수입니다. 그러나 $g' = \dfrac{1}{z}$인 $g \in \operatorname{Mer}(\mathbb{C} - \{0\})$은 없습니다. $\dfrac{1}{z}$이 $\mathbb{C} - \{0\}$에서 극을 갖지 않으므로 그런 $g$는 정칙이고 $\dfrac{1}{z}$의 복소 원시함수입니다. 그러면 [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 거듭제곱근]]의 (1)의 (ii)에 의해 $g$에 상수를 더한 것이 좌표함수의 정칙 로그가 되는데, 같은 항목의 (7)의 (i)에 의해 $\mathbb{C} - \{0\}$에는 그런 로그가 없습니다. 원판 $B(1, 1)$로 옮기면 [[principal-logarithm|로그의 주요 분지]]를 제한한 것이 그런 $g$이고 초등함수입니다.
:::

:::counterexample[추상적인 초등 확대에는 새 상수가 생길 수 있다]
$K = \mathbb{C}(z)$, $z' = 1$이라 하고 $K$ 위의 $t$의 유리함수체 $K(t)$에 $t' = 0$인 미분을 줍시다. $u = 1$로 두면 $t' = \dfrac{u'}{u}$이므로 $K(t)$는 $K$의 초등 확대입니다. $t$는 "$1$의 로그"인 셈인데 $K$에 없는 상수입니다. $\operatorname{Mer}(G)$ 안의 초등 확대에서는 이런 일이 생기지 않습니다. $\operatorname{Mer}(G)$의 상수는 모두 $\mathbb{C}$의 원소이기 때문입니다.
:::

## 확인 질문

:::check[초등함수의 도함수가 언제나 초등함수인 까닭은 무엇인가?]
초등함수 $f$는 $\mathbb{C}(z)$의 어떤 초등 확대 $L$에 속하고, $L$은 정의에 의해 미분체이므로 $f' \in L$입니다. 층마다 미분에 닫혀 있다는 것은 (5)의 (i)입니다. 식의 꼴을 하나씩 따져 미분할 필요가 없습니다.
:::

:::check[초등함수를 계수로 하는 다항식의 근은 거듭제곱근으로 적을 수 없어도 초등함수인가?]
이 항목의 정의에서는 그렇습니다. (가)는 $t_i$가 대수적이기만 하면 되고, 거듭제곱근으로 적힌다는 조건은 없습니다. 다만 그 근이 $\operatorname{Mer}(G)$의 원소, 곧 $G$ 전체에서 한 값으로 정해진 유리형 함수여야 합니다.
:::
