---
title: 내용 보조정리
title_en: Content Lemma for Ideals of a Quadratic Ring of Integers
aliases: [이차 정수환의 내용 보조정리, 아이디얼과 그 켤레의 곱, content lemma, product of an ideal and its conjugate]
kind: lemma
field: number-theory
msc: ["11R11", "11R04"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 두 원소 α, β 가 둘 다 0 은 아닐 때, 정수 Nm_d(α), Tr_d(ασ_d(β)), Nm_d(β) 가 생성하는 ℤ 의 아이디얼을 gℤ (g ≥ 1) 라 하면, α, β 로 생성한 아이디얼과 그 켤레들로 생성한 아이디얼의 곱은 ι(g) 로 생성한 주 아이디얼이다. 둘째 좌표가 1 인 원소와 그 노름을 나누는 자연수 a 의 쌍에서는 g = a 이다.
requires: [divisibility, prime-number, greatest-common-divisor, ring, ring-examples, integral-domain, field, subfield, ideal, ideal-generated-by-finitely-many-elements, product-of-ideals, complex-field, rational-numbers-field, splitting-fields-in-complex-numbers, algebraic-integer, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integrality-by-norm-and-trace, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice]
proof: full
sources:
  - ref: chen-napkin
    loc: "Unique factorization (finally!) 장, The factoring algorithm 절, Example [Factoring 6 in the integers of ℚ(√−5)] alg-NT/dedekind.tex:404–417, 계산 :438–448; Ideal arithmetic 절, Proposition [Ideal arithmetic via generators] :103–112; Unique factorization works 절, Example [What went wrong if 𝒜 is not integrally closed?] :304–316; Minkowski bound and class groups 장, Lemma [Ideals divide their norms] alg-NT/classgrp.tex:753–765, 그 뒤 문단 :767–770"
    checked: original
    note: "404–417행의 예는 ℤ[√−5] 에서 𝔭 = (1 + √−5, 2) = (1 − √−5, 2), 𝔮_1 = (1 + √−5, 3), 𝔮_2 = (1 − √−5, 3) 으로 두고 (2) = 𝔭², (3) = 𝔮_1𝔮_2 라고 적으며 증명은 뒤로 미룬다. 438–448행은 𝔮_1𝔮_2 를 생성원의 곱 (1 + √−5)(1 − √−5), 3(1 + √−5), 3(1 − √−5), 9 로 쓰고 9 − 6 = 3 으로 (3) 을 얻는다. 이것은 이 항목의 (2)를 d = −5, α = 3, β = 1 + √−5 에 쓴 것과 같은 경우이다(노름 9 와 6, 대각합 6 에서 g = 3). 생성원의 곱으로 두 아이디얼의 곱을 쓰는 것은 103–112행의 명제이고, 그 증명은 'Pretty straightforward; just convince yourself' 로 넘긴다. classgrp.tex 753–765행의 보조정리는 아이디얼의 노름 n 에 대하여 아이디얼이 (n) 을 나눈다(포함한다)는 것이고, 767–770행은 갈루아 확대이면 켤레 아이디얼들의 곱이 (n) 이라고 증명 없이 적는다. 이 항목의 (2)는 이차 수체에서 아이디얼과 그 켤레의 곱을 생성원의 노름과 대각합으로 구하는 것이다. 출처의 두 책(Stein 은 책 전체에서 'content' 6건이 모두 19장의 이델(p.196–199), 'conjugate ideal'·'times its conjugate'·'Hurwitz' 0건, 'onjugate' 24건은 원소의 켤레, 매장의 켤레 쌍, 갈루아 군 안의 켤레이며, 20장 Exercises 를 처음부터 읽었다. Napkin 은 alg-NT 의 모든 파일에서 'content'·'Hurwitz' 0건, 'onjugat' 31건은 원소의 켤레, 매장과 켤레복소수)에서 이 진술을 찾지 못했고, 진술과 증명은 이 사이트가 썼다. 증명에서 정수환 전체를 쓰는 곳은 노름과 대각합에 의한 판정(integrality-by-norm-and-trace)이다. 예시 'd = −3 에서 γ = (1 − √−3)/2' 의 두 원소 2, 1 + √−3 은 dedekind.tex 304–316행의 예가 ℤ[√−3] 에서 쓰는 𝔭 = (2, 1 + √−3) 의 생성원과 같고, 그 예는 (1 + √−3)/2 가 ℤ[√−3] 에 들지 않는다는 것을 든다."
  - ref: stein-algebraic-number-theory
    loc: "3.1절 Dedekind Domains, Definition 3.1.6 바로 앞 문단(p.43); 6.3절, Definition 6.3.2 와 Proposition 6.3.4(p.75)"
    checked: original
    note: "p.43 의 문단은 두 아이디얼의 곱을 원소의 곱으로 생성한 아이디얼로 정의한다. 이 항목의 (2)의 왼쪽은 그 곱이다. Definition 6.3.2 는 아이디얼의 노름을 Norm(I) = [O_K : I] 로 정의하고, Proposition 6.3.4 는 그 곱셈성을 진술한다. 이 항목은 노름을 쓰지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 내용 보조정리 증명을 통독했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\beta]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 정수환의 (1)에 의해 $\mathcal{O}_d$는 단위원을 갖는 가환환이고, 그 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것, 두 원소로 생성한 아이디얼 $\alpha\mathcal{O}_d + \beta\mathcal{O}_d$는 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 것, 두 아이디얼의 곱은 [[product-of-ideals|아이디얼의 곱]]의 것이다. 환 $\mathbb{Z}$에서 정수 $a$, $b$, $c$의 열로 생성한 아이디얼은 $a\mathbb{Z} + b\mathbb{Z} + c\mathbb{Z} = \{ax + by + cz : x, y, z \in \mathbb{Z}\}$이고, $\gcd$는 [[greatest-common-divisor|최대공약수]], $\mid$는 [[divisibility|나누어떨어짐]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]), $\alpha, \beta \in \mathcal{O}_d$는 둘 다 $0$은 아니다.

1. (정수 $g$) $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\,\sigma_d(\beta))$, $\operatorname{Nm}_d(\beta)$는 정수이고,
   $$
   \begin{aligned}
   g\mathbb{Z} = {} & \operatorname{Nm}_d(\alpha)\mathbb{Z} \\
   & + \operatorname{Tr}_d\bigl(\alpha\,\sigma_d(\beta)\bigr)\mathbb{Z} \\
   & + \operatorname{Nm}_d(\beta)\mathbb{Z}
   \end{aligned}
   $$
   인 정수 $g \ge 1$이 정확히 하나 있다. 이 항목에서 $g$는 늘 이 정수이다.
   - (i) $g$는 세 정수 $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\,\sigma_d(\beta))$, $\operatorname{Nm}_d(\beta)$를 모두 나누고, 세 정수의 모든 공약수는 $g$를 나눈다. 또 $g = u\operatorname{Nm}_d(\alpha) + v\operatorname{Tr}_d(\alpha\,\sigma_d(\beta)) + w\operatorname{Nm}_d(\beta)$인 정수 $u$, $v$, $w$가 있다.
   - (ii) $\alpha \ne 0$이면 $\operatorname{Nm}_d(\alpha) \ne 0$이고
     $$
     \begin{aligned}
     g = \gcd\Bigl(&\gcd\bigl(\operatorname{Nm}_d(\alpha), \\
     &\quad \operatorname{Tr}_d(\alpha\,\sigma_d(\beta))\bigr), \\
     &\operatorname{Nm}_d(\beta)\Bigr)
     \end{aligned}
     $$
     이다. $\alpha = 0$이면 $\operatorname{Tr}_d(\alpha\,\sigma_d(\beta)) = 0$이고 $g = |\operatorname{Nm}_d(\beta)|$이다.
   - (iii) $\operatorname{Tr}_d(\beta\,\sigma_d(\alpha)) = \operatorname{Tr}_d(\alpha\,\sigma_d(\beta))$이다. 따라서 $\alpha$와 $\beta$의 자리를 바꾸어도 $g$는 같다.
2. (내용 보조정리)
   $$
   \begin{aligned}
   &(\alpha\mathcal{O}_d + \beta\mathcal{O}_d) \\
   &\quad \cdot \bigl(\sigma_d(\alpha)\mathcal{O}_d + \sigma_d(\beta)\mathcal{O}_d\bigr) \\
   &\quad = \iota(g)\,\mathcal{O}_d
   \end{aligned}
   $$
   이다. 왼쪽의 $\cdot$은 두 아이디얼의 곱이다.
3. (둘째 좌표가 $1$인 원소와 자연수의 쌍) $a$가 자연수이고 $\beta \in \mathcal{O}_d$가 어떤 정수 $b$에서 $[\beta]_{\mathcal{E}_d} = (b, 1)$이며 $a \mid \operatorname{Nm}_d(\beta)$라 하자. 그러면 쌍 $\iota(a)$, $\beta$의 $g$는 $a$이고, $\sigma_d(\iota(a)) = \iota(a)$이므로
   $$
   \begin{aligned}
   &\bigl(\iota(a)\mathcal{O}_d + \beta\mathcal{O}_d\bigr) \\
   &\quad \cdot \bigl(\iota(a)\mathcal{O}_d + \sigma_d(\beta)\mathcal{O}_d\bigr) \\
   &\quad = \iota(a)\,\mathcal{O}_d
   \end{aligned}
   $$
   이다.
:::

:::english
Notation is as in the entries on the ring of integers $\mathcal{O}_d$ of a quadratic field, the standard integral basis $\mathcal{E}_d$, ideals, ideals generated by finitely many elements, and products of ideals. In $\mathbb{Z}$, $a\mathbb{Z} + b\mathbb{Z} + c\mathbb{Z} = \{ax + by + cz : x, y, z \in \mathbb{Z}\}$.

**Setting.** $d$ is a squarefree integer other than $1$, and $\alpha, \beta \in \mathcal{O}_d$ are not both $0$.

1. (The integer $g$) $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\sigma_d(\beta))$ and $\operatorname{Nm}_d(\beta)$ are integers, and there is exactly one integer $g \ge 1$ with $g\mathbb{Z} = \operatorname{Nm}_d(\alpha)\mathbb{Z} + \operatorname{Tr}_d(\alpha\sigma_d(\beta))\mathbb{Z} + \operatorname{Nm}_d(\beta)\mathbb{Z}$.
   - (i) $g$ divides the three integers, every common divisor of them divides $g$, and $g = u\operatorname{Nm}_d(\alpha) + v\operatorname{Tr}_d(\alpha\sigma_d(\beta)) + w\operatorname{Nm}_d(\beta)$ for some integers $u$, $v$, $w$.
   - (ii) If $\alpha \ne 0$, then $\operatorname{Nm}_d(\alpha) \ne 0$ and
     $$
     \begin{aligned}
     g = \gcd\Bigl(&\gcd\bigl(\operatorname{Nm}_d(\alpha), \\
     &\quad \operatorname{Tr}_d(\alpha\,\sigma_d(\beta))\bigr), \\
     &\operatorname{Nm}_d(\beta)\Bigr).
     \end{aligned}
     $$
     If $\alpha = 0$, then $\operatorname{Tr}_d(\alpha\sigma_d(\beta)) = 0$ and $g = |\operatorname{Nm}_d(\beta)|$.
   - (iii) $\operatorname{Tr}_d(\beta\sigma_d(\alpha)) = \operatorname{Tr}_d(\alpha\sigma_d(\beta))$, so interchanging $\alpha$ and $\beta$ does not change $g$.
2. (Content lemma)
   $$
   \begin{aligned}
   &(\alpha\mathcal{O}_d + \beta\mathcal{O}_d) \\
   &\quad \cdot \bigl(\sigma_d(\alpha)\mathcal{O}_d + \sigma_d(\beta)\mathcal{O}_d\bigr) \\
   &\quad = \iota(g)\,\mathcal{O}_d.
   \end{aligned}
   $$
3. (A natural number and an element with second coordinate $1$) Let $a$ be a positive integer and $\beta \in \mathcal{O}_d$ with $[\beta]_{\mathcal{E}_d} = (b, 1)$ for some integer $b$ and $a \mid \operatorname{Nm}_d(\beta)$. Then the $g$ of the pair $\iota(a)$, $\beta$ is $a$, and since $\sigma_d(\iota(a)) = \iota(a)$,
   $$
   \begin{aligned}
   &\bigl(\iota(a)\mathcal{O}_d + \beta\mathcal{O}_d\bigr) \\
   &\quad \cdot \bigl(\iota(a)\mathcal{O}_d + \sigma_d(\beta)\mathcal{O}_d\bigr) \\
   &\quad = \iota(a)\,\mathcal{O}_d.
   \end{aligned}
   $$
:::

## 직관

원소 하나로 생성한 아이디얼이면 이 보조정리는 이미 아는 사실입니다. $\beta = 0$일 때 왼쪽은 $(\alpha\mathcal{O}_d)(\sigma_d(\alpha)\mathcal{O}_d) = \alpha\sigma_d(\alpha)\mathcal{O}_d$이고, $\alpha\sigma_d(\alpha)$는 노름을 옮긴 $\iota(\operatorname{Nm}_d(\alpha))$입니다. 생성원이 둘이면 곱은 생성원끼리의 곱 넷, 곧 $\alpha\sigma_d(\alpha)$, $\alpha\sigma_d(\beta)$, $\beta\sigma_d(\alpha)$, $\beta\sigma_d(\beta)$로 생성됩니다. 처음과 끝은 노름을 옮긴 정수이지만 가운데 둘은 정수가 아닐 수 있습니다. 그래도 두 가운데 원소의 합은 대각합을 옮긴 정수이므로, 곱은 세 정수 $\operatorname{Nm}_d(\alpha)$, $\operatorname{Tr}_d(\alpha\sigma_d(\beta))$, $\operatorname{Nm}_d(\beta)$의 최대공약수 $g$를 품습니다.

거꾸로 곱이 $\iota(g)\mathcal{O}_d$에 들어간다는 것이 이 보조정리의 핵심입니다. 그러려면 가운데 원소 $\alpha\sigma_d(\beta)$를 $\iota(g)$로 나눈 $\gamma$가 다시 $\mathcal{O}_d$에 있어야 합니다. $\gamma$의 대각합과 노름은 정수이므로 $\gamma$는 대수적 정수이고, 따라서 정수환에 듭니다. 여기서 정수환이 "대수적 정수 전체"라는 것이 쓰입니다. 정수환보다 작은 환에서는 이 단계가 깨질 수 있고, $d = -3$에서 $\iota(\mathbb{Z})[\sqrt{-3}]$이 그런 예입니다.

## 증명

:::idea
(1)은 $\mathbb{Z}$의 아이디얼이 모두 $n\mathbb{Z}$ 꼴이라는 것에서 나온다. (2)의 $\supseteq$는 $\iota(g)$를 네 곱 $\alpha\sigma_d(\alpha)$, $\alpha\sigma_d(\beta)$, $\beta\sigma_d(\alpha)$, $\beta\sigma_d(\beta)$의 $\iota(\mathbb{Z})$ 계수 결합으로 쓴다. $\subseteq$는 네 곱이 모두 $\iota(g)\mathcal{O}_d$에 든다는 것이고, 가운데 둘에 노름과 대각합에 의한 판정을 쓴다. (3)은 세 정수가 모두 $a$의 배수임을 써서 $g = ae$로 쓰고, $\beta$가 $\iota(e)$의 배수가 되어 좌표 $1$을 $e$가 나누므로 $e = 1$임을 보인다.
:::

:::hint
$\gamma = \iota(1/g)\,\alpha\,\sigma_d(\beta)$로 두면 $\operatorname{Tr}_d(\gamma) = \operatorname{Tr}_d(\alpha\sigma_d(\beta))/g$이고 $\operatorname{Nm}_d(\gamma) = \operatorname{Nm}_d(\alpha)\operatorname{Nm}_d(\beta)/g^2$이다.
:::

:::proof
**쓰는 사실.** "정수환의 (n)"은 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (n), "노름의 (n)"은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (n), "켤레의 (n)"은 [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (n), "아이디얼의 (n)"은 [[ideal|아이디얼]]의 (n), "생성의 (n)"은 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (n), "곱의 (n)"은 [[product-of-ideals|아이디얼의 곱]]의 (n)이다. $\iota$가 정수와 유리수의 합과 곱을 지킨다는 것은 [[complex-field|복소수체]]의 (2)와 그 (i)이다. 이 항목의 설정에서 $\mathcal{O}_d$는 정수환의 (1)에 의해 단위원을 갖는 가환환이므로 아이디얼, 생성, 곱의 항목을 쓸 수 있다. 정수 $a$, $b$, $c$의 열로 생성한 환 $\mathbb{Z}$의 아이디얼 $a\mathbb{Z} + b\mathbb{Z} + c\mathbb{Z}$의 원소는 생성의 정의에 의해 $ax + by + cz$($x, y, z \in \mathbb{Z}$)이다. 마찬가지로 $\alpha\mathcal{O}_d + \beta\mathcal{O}_d$의 원소는 $\alpha r + \beta s$($r, s \in \mathcal{O}_d$)이다.

아래에서 $A = \operatorname{Nm}_d(\alpha)$, $T = \operatorname{Tr}_d(\alpha\,\sigma_d(\beta))$, $B = \operatorname{Nm}_d(\beta)$로 쓴다.

**1의 증명.** 정수환의 (3)에 의해 $\sigma_d(\beta) \in \mathcal{O}_d$이고, 정수환의 (1)에 의해 $\alpha\,\sigma_d(\beta) \in \mathcal{O}_d$이다. 정수환의 (4)에 의해 $A$, $T$, $B$는 정수이다. 생성의 (1)에 의해 $L = A\mathbb{Z} + T\mathbb{Z} + B\mathbb{Z}$는 환 $\mathbb{Z}$의 아이디얼이고 $A, T, B \in L$이다. 아이디얼의 (7)에 의해 $L = g\mathbb{Z}$인 $0$ 이상의 정수 $g$가 정확히 하나 있다. $\alpha \ne 0$이면 노름의 (2)의 (ii)에 의해 $A \ne 0$이고, $\beta \ne 0$이면 $B \ne 0$이다. 설정에 의해 둘 가운데 하나는 성립하므로 $L$은 $0$이 아닌 정수를 품는다. $g = 0$이면 $L = 0\mathbb{Z} = \{0\}$이어서 어긋나므로 $g \ge 1$이다.

(i) $A, T, B \in g\mathbb{Z}$이므로 $g$는 셋을 나눈다. $e$가 셋의 공약수이면 $A, T, B \in e\mathbb{Z}$이고, 아이디얼의 (7)에 의해 $e\mathbb{Z}$는 $\mathbb{Z}$의 아이디얼이므로 생성의 (1)에 의해 $g\mathbb{Z} \subseteq e\mathbb{Z}$이다. $g = g \cdot 1 \in g\mathbb{Z}$이므로 $g \in e\mathbb{Z}$, 곧 $e \mid g$이다. 또 $g \in L$이므로 $g = uA + vT + wB$인 정수 $u$, $v$, $w$가 있다.

(ii) $\alpha \ne 0$이라 하자. 위에서 보였듯 $A \ne 0$이므로 $h = \gcd(A, T)$가 정해지고 [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $h \ge 1$이다. $L$의 원소 $Ax + Ty + Bz$는 $(Ax + Ty) + Bz$이므로 $L$은 두 아이디얼 $A\mathbb{Z} + T\mathbb{Z}$와 $B\mathbb{Z}$의 아이디얼의 (8)의 (ii)의 합과 같은 집합이다(생성의 (2)에 의해 두 원소로 생성한 아이디얼도 같은 합이다). 아이디얼의 (8)의 (iii)에 의해 $A\mathbb{Z} + T\mathbb{Z} = h\mathbb{Z}$이고, $h \ne 0$이므로 다시 (8)의 (iii)에 의해 $h\mathbb{Z} + B\mathbb{Z} = \gcd(h, B)\mathbb{Z}$이다. 따라서 $g\mathbb{Z} = \gcd(h, B)\mathbb{Z}$이고 $\gcd(h, B) \ge 1$이므로, 아이디얼의 (7)의 $n$이 하나뿐이라는 것에 의해 $g = \gcd(h, B)$이다.

$\alpha = 0$이라 하자. $\alpha\,\sigma_d(\beta) = 0 = \iota(0)$이므로 노름의 (3)에 의해 $T = 2 \cdot 0 = 0$이고, 노름의 (2)의 (ii)에 의해 $A = 0$이다. 따라서 $L = \{Bz : z \in \mathbb{Z}\}$이다. $Bz = |B|(\pm z)$이고 $|B|z = B(\pm z)$이므로(부호는 $B$의 부호) $L = |B|\mathbb{Z}$이다. 설정에 의해 $\beta \ne 0$이므로 $B \ne 0$, 곧 $|B| \ge 1$이고, 아이디얼의 (7)에 의해 $g = |B|$이다.

(iii) 켤레의 (1)의 (i)에 의해 $\sigma_d(\alpha\,\sigma_d(\beta)) = \sigma_d(\alpha)\,\beta$이고, 노름의 (3)에 의해 $\operatorname{Tr}_d(\sigma_d(\delta)) = \operatorname{Tr}_d(\delta)$이므로 $\operatorname{Tr}_d(\beta\,\sigma_d(\alpha)) = T$이다. $\alpha$와 $\beta$를 바꾼 쌍의 세 정수는 $B$, $T$, $A$이고, $Bx + Ty + Az = Az + Ty + Bx$이므로 생성한 아이디얼이 같다. 따라서 $g$도 같다.

**2의 증명.** $I = \alpha\mathcal{O}_d + \beta\mathcal{O}_d$, $J = \sigma_d(\alpha)\mathcal{O}_d + \sigma_d(\beta)\mathcal{O}_d$라 하자. 정수환의 (3)에 의해 $\sigma_d(\alpha), \sigma_d(\beta) \in \mathcal{O}_d$이므로 $J$는 $\mathcal{O}_d$의 원소로 생성한 아이디얼이다. 생성의 (1)에 의해 $\alpha, \beta \in I$이고 $\sigma_d(\alpha), \sigma_d(\beta) \in J$이다.

먼저 정수환의 (5)에 의해
$$
\alpha\,\sigma_d(\alpha) = \iota(A), \qquad \beta\,\sigma_d(\beta) = \iota(B)
$$
이다. 노름의 정의에 의해 $\iota(T) = \alpha\,\sigma_d(\beta) + \sigma_d(\alpha\,\sigma_d(\beta))$이고, 켤레의 (1)의 (i)에 의해 $\sigma_d(\alpha\,\sigma_d(\beta)) = \sigma_d(\alpha)\,\beta$이므로
$$
\iota(T) = \alpha\,\sigma_d(\beta) + \beta\,\sigma_d(\alpha)
$$
이다.

*$\iota(g)\mathcal{O}_d \subseteq IJ$.* 곱의 (1)에 의해 $IJ$는 $\mathcal{O}_d$의 아이디얼이고 네 원소 $\alpha\sigma_d(\alpha)$, $\alpha\sigma_d(\beta)$, $\beta\sigma_d(\alpha)$, $\beta\sigma_d(\beta)$는 $IJ$에 든다. 따라서 $\iota(A)$, $\iota(T)$, $\iota(B)$는 $IJ$에 든다. (1)의 (i)의 $u$, $v$, $w$에 대하여 $\iota$가 합과 곱을 지키므로
$$
\iota(g) = \iota(u)\iota(A) + \iota(v)\iota(T) + \iota(w)\iota(B)
$$
이다. 정수환의 (2)에 의해 $\iota(u), \iota(v), \iota(w) \in \mathcal{O}_d$이므로, 아이디얼의 흡수 조건과 덧셈에 닫혀 있다는 것에 의해 $\iota(g) \in IJ$이다. 아이디얼의 (6)의 (ii)에 의해 $\iota(g)\mathcal{O}_d \subseteq IJ$이다.

*$IJ \subseteq \iota(g)\mathcal{O}_d$.* 아이디얼의 (6)의 (i)에 의해 $\iota(g)\mathcal{O}_d$는 아이디얼이므로, 곱의 (1)에 의해 $x \in I$와 $y \in J$마다 $xy \in \iota(g)\mathcal{O}_d$임을 보이면 된다. 먼저 네 원소가 $\iota(g)\mathcal{O}_d$에 든다는 것을 보인다.

- (1)의 (i)에 의해 $A = g A'$, $B = g B'$인 정수 $A'$, $B'$가 있다. $\iota(A) = \iota(g)\iota(A')$, $\iota(B) = \iota(g)\iota(B')$이고 정수환의 (2)에 의해 $\iota(A'), \iota(B') \in \mathcal{O}_d$이다.
- $\gamma = \iota(1/g)\,\alpha\,\sigma_d(\beta)$로 둔다. [[quadratic-field|이차 수체]] $\iota(\mathbb{Q})(\sqrt{d})$는 $\mathbb{C}$의 부분체이고 그 (2)의 원소의 꼴($y = 0$)에 의해 $\iota(1/g)$를 품으므로 $\gamma \in \iota(\mathbb{Q})(\sqrt{d})$이다. 노름의 (3)에 의해 $\operatorname{Tr}_d(\gamma) = T/g$이고, 노름의 (2)의 (i)에 의해
  $$
  \begin{aligned}
  \operatorname{Nm}_d(\gamma) &= \frac{1}{g^2}\operatorname{Nm}_d(\alpha) \\
  &\qquad \cdot \operatorname{Nm}_d\bigl(\sigma_d(\beta)\bigr) \\
  &= \frac{AB}{g^2} = A'B'
  \end{aligned}
  $$
  이다. $g \mid T$이므로 둘 다 정수이고, [[integrality-by-norm-and-trace|노름과 대각합에 의한 정수환의 판정]]의 (1)에 의해 $\gamma \in \mathcal{O}_d$이다. $\iota(g)\iota(1/g) = \iota(1) = 1$이므로 $\alpha\,\sigma_d(\beta) = \iota(g)\gamma$이다.
- 켤레의 (1)의 (i), (iii)에 의해 $\beta\,\sigma_d(\alpha) = \sigma_d(\iota(g)\gamma) = \iota(g)\,\sigma_d(\gamma)$이고, 정수환의 (3)에 의해 $\sigma_d(\gamma) \in \mathcal{O}_d$이다.

이제 $x = \alpha r + \beta s \in I$, $y = \sigma_d(\alpha) r' + \sigma_d(\beta) s' \in J$($r, s, r', s' \in \mathcal{O}_d$)이면, 곱셈의 교환법칙·결합법칙과 분배법칙에 의해
$$
\begin{aligned}
xy = {} & \alpha\sigma_d(\alpha)\,rr' + \alpha\sigma_d(\beta)\,rs' \\
& + \beta\sigma_d(\alpha)\,sr' + \beta\sigma_d(\beta)\,ss'
\end{aligned}
$$
이다. 앞의 세 문단에 의해 네 항은 각각 $\iota(g)$에 $\mathcal{O}_d$의 원소를 곱한 것이므로, 정수환의 (1)과 분배법칙에 의해 $xy = \iota(g)c$인 $c \in \mathcal{O}_d$가 있다. 따라서 $xy \in \iota(g)\mathcal{O}_d$이다.

**3의 증명.** $\beta$의 둘째 좌표가 $1$이므로 $\beta \ne 0$이고, (1)을 쌍 $\iota(a)$, $\beta$에 쓸 수 있다. 노름의 (2)의 (i)에 의해 $\operatorname{Nm}_d(\iota(a)) = a^2$이고, 노름의 (3)의 $\operatorname{Tr}_d(\iota(q)\delta) = q\operatorname{Tr}_d(\delta)$와 $\operatorname{Tr}_d(\sigma_d(\delta)) = \operatorname{Tr}_d(\delta)$에 의해
$$
\operatorname{Tr}_d\bigl(\iota(a)\sigma_d(\beta)\bigr) = a\operatorname{Tr}_d(\beta)
$$
이다. $a \mid \operatorname{Nm}_d(\beta)$이므로 $\operatorname{Nm}_d(\beta) = ak$인 정수 $k$가 있다. $t = \operatorname{Tr}_d(\beta)$라 하자(정수환의 (4)에 의해 정수이다).

(1)의 증명과 같이, 아이디얼의 (7)에 의해 $e\mathbb{Z} = a\mathbb{Z} + t\mathbb{Z} + k\mathbb{Z}$인 $0$ 이상의 정수 $e$가 하나 있고, $a \ne 0$이 이 아이디얼에 들므로 $e \ge 1$이다. 쌍 $\iota(a)$, $\beta$의 세 정수는 $a^2$, $at$, $ak$이고, 정수 $x$, $y$, $z$에 대하여 $a^2x + aty + akz = a(ax + ty + kz)$이므로
$$
\begin{aligned}
a^2\mathbb{Z} + at\mathbb{Z} + ak\mathbb{Z} &= \{am : m \in e\mathbb{Z}\} \\
&= (ae)\mathbb{Z}
\end{aligned}
$$
이다. $ae \ge 1$이므로 아이디얼의 (7)에 의해 쌍 $\iota(a)$, $\beta$의 $g$는 $ae$이다.

남은 것은 $e = 1$이다. $e$는 $a$, $t$, $k$를 나누므로 $a = ea_1$, $t = et_1$, $k = ek_1$인 정수 $a_1$, $t_1$, $k_1$이 있다. $\eta = \iota(1/e)\,\beta$로 두면 같은 까닭으로 $\eta \in \iota(\mathbb{Q})(\sqrt{d})$이고, 노름의 (3)과 (2)의 (i)에 의해
$$
\begin{aligned}
\operatorname{Tr}_d(\eta) &= \frac{t}{e} = t_1, \\
\operatorname{Nm}_d(\eta) &= \frac{ak}{e^2} = a_1 k_1
\end{aligned}
$$
은 정수이다. 노름과 대각합에 의한 판정의 (1)에 의해 $\eta \in \mathcal{O}_d$이고, $\beta = \iota(e)\,\eta$이다. $e$는 자연수이고 $[\beta]_{\mathcal{E}_d} = (b, 1)$이므로 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (5)에 의해 $e \mid b$이고 $e \mid 1$이다. [[prime-number|소수]]의 진술에서 $1$의 양의 약수 $e$는 $1 \le e \le 1$이므로 $e = 1$이다. 따라서 $g = a$이다.

켤레의 (1)의 (iii)에 의해 $\sigma_d(\iota(a)) = \iota(a)$이므로, (2)를 쌍 $\iota(a)$, $\beta$에 쓰면 마지막 등식이 나온다. $d \equiv 1 \pmod 4$이면 가정 $[\beta]_{\mathcal{E}_d} = (b, 1)$은 $\beta = b + \frac{1 + \sqrt{d}}{2}$라는 뜻이고, $d \equiv 2, 3 \pmod 4$이면 $\beta = b + \sqrt{d}$라는 뜻이다. 위의 논법은 두 경우에 똑같이 쓰인다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −7 에서 2 와 (1 + √−7)/2]
$d = -7$, $\alpha = 2$, $\beta = \frac{1 + \sqrt{-7}}{2}$라 합시다. $\operatorname{Nm}_{-7}(2) = 4$이고 $\operatorname{Nm}_{-7}(\beta) = \frac{1}{4} + \frac{7}{4} = 2$이며,
$$
\begin{aligned}
&\operatorname{Tr}_{-7}\Bigl(2 \cdot \frac{1 - \sqrt{-7}}{2}\Bigr) \\
&\quad = \operatorname{Tr}_{-7}(1 - \sqrt{-7}) = 2
\end{aligned}
$$
입니다. 세 정수 $4$, $2$, $2$의 최대공약수는 $2$이므로 (2)에 의해
$$
\begin{aligned}
&(2\mathcal{O}_{-7} + \beta\mathcal{O}_{-7}) \\
&\quad \cdot \bigl(2\mathcal{O}_{-7} + \sigma_{-7}(\beta)\mathcal{O}_{-7}\bigr) = 2\mathcal{O}_{-7}
\end{aligned}
$$
입니다. $[\beta]_{\mathcal{E}_{-7}} = (0, 1)$이고 $2 \mid 2$이므로 (3)의 경우이기도 합니다.
:::

:::example[d = −3 에서 γ = (1 − √−3)/2]
$d = -3$, $\alpha = 2$, $\beta = 1 + \sqrt{-3}$이면 $\operatorname{Nm}_{-3}(2) = 4$, $\operatorname{Nm}_{-3}(\beta) = 1 + 3 = 4$이고 $\operatorname{Tr}_{-3}(2(1 - \sqrt{-3})) = 4$이므로 $g = 4$입니다. 증명의 $\gamma$는
$$
\gamma = \frac{1}{4} \cdot 2(1 - \sqrt{-3}) = \frac{1 - \sqrt{-3}}{2}
$$
이고, 대각합 $1$과 노름 $1$이 정수이므로 $\mathcal{O}_{-3}$에 듭니다. $\gamma = \frac{1}{2} - \frac{1}{2}\sqrt{-3}$은 정수 $m$, $n$으로 $m + n\sqrt{-3}$이라 쓸 수 없으므로, 정수환을 그런 원소 전체로 좁히면 이 단계가 성립하지 않습니다. 실제로 $\mathcal{O}_{-3}$에서는 $\beta = 2 \cdot \frac{1 + \sqrt{-3}}{2}$이므로 $2\mathcal{O}_{-3} + \beta\mathcal{O}_{-3} = 2\mathcal{O}_{-3}$이고, (2)는 $(2\mathcal{O}_{-3})(2\mathcal{O}_{-3}) = 4\mathcal{O}_{-3}$이라는 등식입니다.
:::

:::counterexample[두 노름의 최대공약수가 g 보다 큰 쌍]
$g$는 두 노름만으로 정해지지 않고 대각합도 필요합니다. $d = -2$, $\alpha = 1 + \sqrt{-2}$, $\beta = 1 - \sqrt{-2}$이면 $\operatorname{Nm}_{-2}(\alpha) = \operatorname{Nm}_{-2}(\beta) = 3$이어서 두 노름의 최대공약수는 $3$입니다. 그런데 $\sigma_{-2}(\beta) = \alpha$이므로
$$
\begin{aligned}
\operatorname{Tr}_{-2}\bigl(\alpha\,\sigma_{-2}(\beta)\bigr) &= \operatorname{Tr}_{-2}(\alpha^2) \\
&= \operatorname{Tr}_{-2}(-1 + 2\sqrt{-2}) \\
&= -2
\end{aligned}
$$
이고 $g = \gcd(\gcd(3, -2), 3) = 1$입니다. (2)에 의해 이 쌍으로 생성한 아이디얼 $I$에 대하여 $I \cdot I = \mathcal{O}_{-2}$이고(켤레들로 생성한 아이디얼이 $I$ 자신입니다), 실제로 $\alpha + \beta = 2$와 $\alpha\beta = 3$이 $I$에 들므로 $1 = 3 - 2 \in I$입니다.
:::

## 확인 질문

:::check[$\beta = 0$이면 (2)는 무엇을 말하는가?]
(1)의 (iii)과 (ii)에 의해 $g = |\operatorname{Nm}_d(\alpha)|$이고, $0$에 무엇을 곱해도 $0$이므로 왼쪽은 $(\alpha\mathcal{O}_d)(\sigma_d(\alpha)\mathcal{O}_d)$입니다. (2)는 이것이 $\iota(|\operatorname{Nm}_d(\alpha)|)\mathcal{O}_d$라는 것이고, 아이디얼의 곱의 (3)과 정수환의 (5)로 얻는 $\alpha\sigma_d(\alpha)\mathcal{O}_d = \iota(\operatorname{Nm}_d(\alpha))\mathcal{O}_d$와 같습니다($\iota(-n)c = \iota(n)(-c)$이므로 부호는 주 아이디얼을 바꾸지 않습니다).
:::

:::check[$d = 6$, $a = 5$, $\beta = 1 + \sqrt{6}$은 (3)의 가정을 만족하는가?]
만족합니다. $[\beta]_{\mathcal{E}_6} = (1, 1)$이고 $\operatorname{Nm}_6(\beta) = 1 - 6 = -5$는 $5$의 배수입니다. 따라서 $g = 5$이고, 실제로 세 정수 $25$, $\operatorname{Tr}_6(5(1 - \sqrt{6})) = 10$, $-5$의 최대공약수도 $5$입니다.
:::
