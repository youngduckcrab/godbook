---
title: 단사인 정함수
title_en: Injective Entire Functions
aliases: [복소평면의 자기동형, 복소평면의 쌍정칙 자기동형, automorphisms of the complex plane, injective entire function, entire automorphism]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "복소평면 전체에서 정칙이고 단사인 함수는 상수항이 있는 일차함수뿐이다. 따라서 복소평면의 쌍정칙 자기동형은 이런 함수가 전부이고, 복소평면은 자신과 다른 어떤 열린집합과도 쌍정칙이 아니다. 특히 단위 원판과 쌍정칙이 아니다."
requires: [biholomorphic-function, complex-derivative, complex-derivative-rules, injective-holomorphic-function, isolated-singularity, casorati-weierstrass-theorem, riemann-removable-singularity-theorem, compact-subsets-of-complex-plane, liouville-theorem, growth-of-complex-polynomial, complex-polynomial-function, fundamental-theorem-of-algebra, elementary-biholomorphic-maps, moebius-transformation, extended-complex-plane, three-points-determine-a-moebius-transformation, open-set-in-metric-space, complex-plane-as-metric-space, injective-surjective-bijective, complex-number, complex-field, modulus-of-complex-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "Exercise 5.2.18 과 Exercise 5.2.19 (p.128), 2.2.3 소절 Inverse function theorem and automorphisms 의 Exercise 2.2.14 (p.35)와 마지막 문단 (p.36); 5.2절, Exercise 5.2.28 (p.131); 6.3.1 소절, Exercise 6.3.3, 6.3.5, 6.3.9 (p.159)"
    checked: original
    note: "(2)의 내용은 p.36 의 'automorphisms of ℂ are simply the affine maps' 이고, Exercise 5.2.19 가 그것을 무한대에서의 특이점으로 보이게 하는 문제이다. 이 항목은 원점을 고립 특이점으로 갖는 함수 f(1/z) 로 같은 길을 가고, 단사라는 가정만으로 시작한다. Exercise 5.2.18 은 정함수가 무한대에서 갖는 특이점의 종류로 다항함수를 가려내는 문제이다. 일차함수가 자기동형이라는 쪽은 Exercise 2.2.14 이다. Exercise 6.3.9 는 단사인 정함수가 전사임을, Exercise 6.3.3 은 ℂ 에서 ℂ 가 아닌 단일연결 영역으로 가는 정칙함수가 상수임을 보이게 하고, 차례로 (2), (5)와 내용이 겹친다. Exercise 6.3.5 의 b)는 서로 다른 두 점을 고정하지만 항등함수가 아닌 정함수를 찾게 하는데, 단사를 가정하는 (4)와 견줄 수 있다. Exercise 5.2.28 은 리만 구에서 같은 물음을 다룬다. 반례 '도함수가 $0$이 되지 않지만 단사가 아닌 정함수'의 지수함수는 p.36 에도 있다."
  - ref: lebl-guide-complex-analysis
    loc: "3.3절, Exercise 3.3.34 (p.81)"
    checked: original
    note: "도함수가 0 이 되지 않는 다항함수는 일차함수라는 문제이다. (1)의 증명 넷째 단계가 이 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정함수는 정의역이 $\mathbb{C}$ 전체인 정칙함수이고([[complex-derivative|복소 미분]]), 쌍정칙 함수와 쌍정칙 자기동형의 군 $\operatorname{Bih}(\mathbb{C})$, 단위 원판 $\mathbb{D}$는 [[biholomorphic-function|쌍정칙 함수]]의 것이다. 단사와 전사는 [[injective-surjective-bijective|단사, 전사, 전단사]], 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$의 점 $\jmath(z) = [z : 1]$과 무한원점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]], 행렬이 정하는 변환은 [[moebius-transformation|뫼비우스 변환]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

다음이 성립한다.

1. (**단사인 정함수**) $f : \mathbb{C} \to \mathbb{C}$가 단사인 정함수이면, 복소수 $a \ne 0$과 $b$가 있어 모든 복소수 $z$에서
   $$
   f(z) = az + b
   $$
   이다. 이런 $(a, b)$는 하나뿐이고 $b = f(0)$, $a = f(1) - f(0)$이다.
2. (**복소평면의 자기동형**) $\operatorname{Bih}(\mathbb{C})$는 복소수 $a \ne 0$과 $b$에 대하여 $z$에서의 값이 $az + b$인 함수 전체의 집합이다. 특히 단사인 정함수는 전사이다.
3. (무한원점을 고정하는 뫼비우스 변환) $a \ne 0$과 $b$가 복소수이고 $f(z) = az + b$이면, 행렬 $\begin{pmatrix} a & b \\ 0 & 1 \end{pmatrix}$이 정하는 뫼비우스 변환은 $[1 : 0]$을 고정하고 모든 복소수 $z$에서 $\jmath(z)$를 $\jmath(f(z))$로 보낸다. 거꾸로 $[1 : 0]$을 고정하는 뫼비우스 변환은 모두 이렇게 $\operatorname{Bih}(\mathbb{C})$의 원소 하나에서 나온다.
4. (두 점의 상으로 정하기) $p_1 \ne p_2$이고 $q_1 \ne q_2$인 복소수에 대하여, $f(p_1) = q_1$이고 $f(p_2) = q_2$인 $f \in \operatorname{Bih}(\mathbb{C})$가 정확히 하나 있다.
5. (다른 열린집합과 견주기) $G \subseteq \mathbb{C}$가 열린집합이고 $G \ne \mathbb{C}$이면 $\mathbb{C}$와 $G$는 쌍정칙이 아니다. 특히 $\mathbb{C}$와 $\mathbb{D}$는 쌍정칙이 아니다.
:::

:::english
An injective entire function has the form $az + b$ with $a \ne 0$. Hence these functions make up the group of holomorphic automorphisms of $\mathbb{C}$; they correspond to the Möbius transformations that fix the point at infinity, and each is determined by its values at two distinct points. The plane is not biholomorphic to any open set $G \ne \mathbb{C}$, in particular not to the unit disc.
:::

## 직관

정함수를 원점에서 아주 먼 곳에서 바라봅시다. 단사이면 원판 $\mathbb{D}$ 안에서 이미 쓴 값을 먼 곳에서 다시 쓸 수 없습니다. 그런데 정함수가 먼 곳에서 걷잡을 수 없이 흔들리면 그곳의 값이 평면의 어디에나 가까이 가므로, $\mathbb{D}$에서 쓴 값과 부딪칩니다. 그래서 단사인 정함수는 먼 곳에서 얌전해야 하고, 얌전하면 다항함수입니다.

다항함수 가운데 단사인 것은 일차함수뿐입니다. 차수가 $2$ 이상이면 도함수도 상수가 아닌 다항함수여서 대수학의 기본정리에 의해 어디선가 $0$이 되고, 그 점 가까이에서 함수는 단사가 아닙니다.

여기서 "먼 곳에서 흔들린다"를 엄밀하게 말하는 방법은 새 정의가 아니라 $f(1/z)$입니다. 이 함수는 $0$을 뺀 평면에서 정칙이고, $0$에 가까운 $z$는 $1/z$로 가면 원점에서 먼 점입니다. 그래서 $0$이 어떤 종류의 고립 특이점인지가 $f$가 먼 곳에서 어떤지를 말해 줍니다.

(5)는 이 강의가 풀려는 물음의 한쪽 답입니다. 평면 전체는 구멍이 없는 열린집합이지만 원판과 쌍정칙이 아닙니다. $\mathbb{D}$로 가는 정함수는 유계이므로 [[liouville-theorem|리우빌 정리]]에 의해 상수함수라는 것으로도 알 수 있습니다.

## 증명

:::idea
$g(z) = f(1/z)$의 고립 특이점 $0$을 본다. 진성 특이점이면 [[casorati-weierstrass-theorem|카소라티–바이어슈트라스 정리]]가 단사와 어긋난다. 아니면 $|f(z)| \le A + B|z|^k$ 꼴의 어림이 나와 $f$는 다항함수이고, 차수가 $2$ 이상이면 $f'$이 근을 가져 단사와 어긋난다.
:::

:::hint
$f(\mathbb{D})$는 열린집합이고 $f(0)$을 품는다. $|u| > 1$인 $u$에서의 값이 $f(0)$에 아주 가까우면 무엇이 문제인가?
:::

:::proof
**(1)** $f$가 단사인 정함수라 하자.

*첫째 단계.* $z \in \mathbb{C} - \{0\}$에서의 값이 $g(z) = f(1/z)$인 함수 $g$를 두자. [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (ii)와 (5)에 의해 $g$는 정칙함수이고, $0$은 $g$의 고립 특이점이다.

*둘째 단계: $0$은 $g$의 진성 특이점이 아니다.* 진성 특이점이라 하자. [[injective-holomorphic-function|단사인 정칙함수]]의 (2)의 (i)에 의해 $f(\mathbb{D})$는 열린집합이고 $f(0)$을 품으므로, $B(f(0), \varepsilon) \subseteq f(\mathbb{D})$인 실수 $\varepsilon > 0$이 있다. 카소라티–바이어슈트라스 정리의 (1)을 $\delta = 1$로 쓰면 $0 < |z| < 1$이고 $|g(z) - f(0)| < \varepsilon$인 $z$가 있다. $u = 1/z$로 두면 $|u| > 1$이고 $f(u) = g(z) \in f(\mathbb{D})$이다. 그러면 $f(u) = f(v)$인 $v \in \mathbb{D}$가 있는데, $|v| < 1 < |u|$이므로 $v \ne u$이다. 이것은 $f$가 단사라는 것과 어긋난다.

*셋째 단계: $f$는 다항함수이다.* 둘째 단계에 의해 $0$은 $g$의 제거가능 특이점이거나 극이다. [[isolated-singularity|고립 특이점]]의 정의에 의해 $0$ 이상인 정수 $k$가 있어 $0$은 $z^k g$의 제거가능 특이점이다. [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)의 (iii)에 의해 실수 $r > 0$과 $B$가 있어 $0 < |z| < r$이면 $|z|^k|g(z)| \le B$이다. 이런 $z$가 있으므로 $0 \le B$이다. $|u| > 1/r$이면 $z = 1/u$로 두어
$$
|f(u)| = |g(z)| \le B\,|z|^{-k} = B\,|u|^k
$$
이다. 또 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (2)와 (4)의 (ii)에 의해 실수 $A \ge 0$이 있어 $|u| \le 1/r$이면 $|f(u)| \le A$이다($f$는 복소 미분의 (3)에 의해 연속이다). 따라서 모든 복소수 $u$에서 $|f(u)| \le A + B|u|^k$이고, 리우빌 정리의 (2)에 의해 $f$는 [[complex-polynomial-function|복소 다항함수]]이다.

*넷째 단계: 차수는 $1$이다.* $f$는 단사이므로 상수함수가 아니다. [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (3)의 (ii)에 의해 $f$는 영함수가 아니고 $m = \deg f \ge 1$이다. $f$의 최고차계수를 $a_m \ne 0$이라 하자. $m \ge 2$라 하면, 복소 미분의 법칙의 (4)의 (iii)에 의해 $f'$은 끝 번호가 $m - 1$이고 끝 계수가 $ma_m \ne 0$인 복소 다항함수이므로 차수가 $m - 1 \ge 1$이다. [[fundamental-theorem-of-algebra|대수학의 기본정리]]의 (1)에 의해 $f'(z_0) = 0$인 $z_0$이 있다. 이것은 단사인 정칙함수의 (1)과 어긋난다. 따라서 $m = 1$이고 $f(z) = az + b$, $a = a_1 \ne 0$이다.

$f(0) = b$이고 $f(1) = a + b$이므로 $(a, b)$는 적힌 대로 하나로 정해진다.

**(2)** $a \ne 0$이면 $az + b$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (1)에 의해 $\operatorname{Bih}(\mathbb{C})$의 원소이다. 거꾸로 $\operatorname{Bih}(\mathbb{C})$의 원소는 단사인 정함수이므로 (1)에 의해 이 꼴이다. 단사인 정함수는 (1)에 의해 이 꼴이므로 $\operatorname{Bih}(\mathbb{C})$의 원소이고, 따라서 전사이다.

**(3)** 앞 문장은 뫼비우스 변환의 (1)의 (i)과 (iii)에서 $c = 0$, $d = 1$로 둔 것이다. 거꾸로 $N = \begin{pmatrix} \alpha & \beta \\ \gamma & \delta \end{pmatrix}$가 정하는 변환이 $[1 : 0]$을 고정한다고 하자. 같은 항목의 (1)의 (iii)에 의해 $\gamma = 0$이고, $\alpha\delta = \det N \ne 0$이므로 $\delta \ne 0$이다. 같은 항목의 (3)에 의해 $\delta^{-1}N = \begin{pmatrix} \alpha/\delta & \beta/\delta \\ 0 & 1 \end{pmatrix}$도 같은 변환을 정하고, $\alpha/\delta \ne 0$이다. 이 변환은 $f(z) = (\alpha/\delta)z + \beta/\delta$에서 나온다. $\jmath$가 단사이므로 $f$는 변환으로 정해진다.

**(4)** [[three-points-determine-a-moebius-transformation|세 점의 값이 뫼비우스 변환을 정한다]]의 (2)에 의해 $[1 : 0]$을 $[1 : 0]$으로, $\jmath(p_1)$을 $\jmath(q_1)$로, $\jmath(p_2)$를 $\jmath(q_2)$로 보내는 뫼비우스 변환이 정확히 하나 있다. 여기에 (3)을 쓰면 된다.

**(5)** $f : \mathbb{C} \to G$가 쌍정칙 함수라 하자. $f$를 $\mathbb{C}$에서 $\mathbb{C}$로의 함수로 보면 단사인 정함수이므로 (2)에 의해 $f(\mathbb{C}) = \mathbb{C}$이다. 그런데 $f(\mathbb{C}) = G$이므로 $G = \mathbb{C}$이다. $\mathbb{D} \ne \mathbb{C}$이므로 뒤의 문장도 성립한다.
:::

## 예시와 반례

:::example[두 점의 값으로 자기동형 찾기]
$f \in \operatorname{Bih}(\mathbb{C})$이고 $f(0) = 1$, $f(1) = i$이면 (1)에 의해 $f(z) = (i - 1)z + 1$입니다. $f(z) = z$인 점은 $(2 - i)z = 1$에서 $z = (2 + i)/5$ 하나입니다. (3)의 말로 하면 이 변환이 고정하는 $\mathbb{P}^1(\mathbb{C})$의 점은 $[1 : 0]$과 $\jmath((2 + i)/5)$ 둘입니다.
:::

:::counterexample[도함수가 $0$이 되지 않지만 단사가 아닌 정함수]
$\exp$는 정함수이고 $\exp' = \exp$는 어디에서도 $0$이 아닙니다. 그러나 $\exp(z + 2\pi i) = \exp(z)$이므로 단사가 아닙니다. 다항함수가 아닌 정함수에서는 도함수만 보아서는 단사인지 알 수 없습니다. 이때 첫째 단계의 $g(z) = \exp(1/z)$는 $0$을 진성 특이점으로 갖습니다. 제거가능 특이점이거나 극이면 셋째 단계에 의해 $\exp$가 다항함수인데, $\exp$는 상수함수가 아니고 근이 없기 때문입니다.
:::

:::counterexample[실함수 $x^3 + x$]
$x$에서의 값이 $x^3 + x$인 실함수는 도함수 $3x^2 + 1$이 늘 양수이므로 순증가이고 단사입니다. 일차함수가 아닌데도 단사입니다. 같은 식의 복소 다항함수 $z^3 + z = z(z^2 + 1)$은 $0$, $i$, $-i$에서 모두 값이 $0$이므로 단사가 아닙니다. (1)은 정의역이 $\mathbb{C}$ 전체라는 것을 씁니다.
:::

:::counterexample[정의역에서 한 점을 뺐을 때]
$z \ne 0$에서의 값이 $1/z$인 함수는 $\mathbb{C} - \{0\}$에서 정칙이고 단사이지만 $az + b$ 꼴이 아닙니다. 이 함수는 $\mathbb{C} - \{0\}$의 쌍정칙 자기동형입니다. (1)의 "정함수"를 "$\mathbb{C} - \{0\}$ 위의 정칙함수"로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{C} - \{0\}$은 $\mathbb{C}$와 쌍정칙입니까?]
아닙니다. $\mathbb{C} - \{0\}$은 열린집합이고 $\mathbb{C}$와 다르므로 (5)에 의해 쌍정칙이 아닙니다.
:::

:::check[단사인 정함수 $f$가 $f(0) = 0$이고 $f'(0) = 1$이면 $f$는 무엇입니까?]
항등함수입니다. $f(z) = az + b$에서 $b = f(0) = 0$이고 $a = f'(0) = 1$입니다. 정의역이 $\mathbb{D}$이면 사정이 다릅니다. $z/(1 - z)^2$은 $\mathbb{D}$에서 단사인 정칙함수이고 $0$에서의 값과 미분계수가 $0$과 $1$이지만 항등함수가 아닙니다.
:::
