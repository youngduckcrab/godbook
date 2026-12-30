---
title: 브라우어 군의 예
title_en: Examples of Brauer Groups
aliases: [실수체의 브라우어 군, 유한체의 브라우어 군, 대수적으로 닫힌 체의 브라우어 군, Brauer group of the real numbers, Brauer group of a finite field, Br(R)]
kind: proposition
field: ring-theory
msc: ["16K50", "16K20"]
level: undergrad
summary: 대수적으로 닫힌 체와 유한체의 브라우어 군은 원소가 하나이다. 실수체의 브라우어 군은 원소가 둘이고 자명하지 않은 류는 사원수의 류이다. 따라서 이 체들 위의 중심 단순 대수를 모두 적을 수 있다.
requires: [field, algebraically-closed-field, finite-set, brauer-group, central-simple-algebra, splitting-by-a-finite-extension, wedderburn-little-theorem, frobenius-theorem-on-real-division-algebras, quaternion, center-and-opposite-ring, base-change-and-splitting, group-isomorphism, finite-and-real-semisimple-algebras]
proof: full
sources:
  - ref: stacks-project-brauer
    loc: "Lemma 074M, brauer.tex:449–461"
    checked: original
    note: "Lemma 074M 이 (1)이다. 출처는 중심 나눗셈대수의 원소가 생성하는 부분환이 체라는 것에서 바로 증명한다."
  - ref: coquand-lombardi-neuwirth-central-simple-algebras
    loc: "Lemma 3.1, p.7"
    checked: original
    note: "대수적으로 닫힌 체 위의 중심 단순 대수가 행렬대수라는 것으로, (1)에 해당한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion Algebras and Brauer group, Remark 7.8, p.85; 7.4절 Classifying invariants over local and global fields, Lemma 7.30 의 증명, p.94"
    checked: original
    note: "Remark 7.8 은 유한체를 중심으로 하는 나눗셈대수가 그 체뿐이라는 것을 웨더번의 정리로 적는다. (2)와 같은 내용이다. Lemma 7.30 의 증명은 실수체 위의 사원수 나눗셈대수가 ℍ 뿐이라고 적는다. (3)의 (i)과 관련된다."
  - ref: bresar-shulman-frobenius-theorem
    loc: "2절, Theorem 2.1, p.3"
    checked: original
    note: "프로베니우스 정리이다. (3)의 (i)에서 실수 위의 중심 나눗셈대수를 모두 찾는 데 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
[[brauer-group|브라우어 군]] $\operatorname{Br}(k)$와 류 $[A]$, [[central-simple-algebra|중심 단순 대수]], [[quaternion|사원수]] 전체 $\mathbf{H}$를 쓴다.

1. (대수적으로 닫힌 체) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이면 $\operatorname{Br}(k) = \{1\}$이다. 특히 $\operatorname{Br}(\mathbb{C}) = \{1\}$이다.
2. (유한체) $k$가 [[field|체]]이고 [[finite-set|유한집합]]이면 $\operatorname{Br}(k) = \{1\}$이다. 따라서 $k$ 위의 중심 단순 대수는 모두 어떤 자연수 $n$에 대하여 $M_{n \times n}(k)$와 동형이다.
3. (실수체)
   - (i) $\operatorname{Br}(\mathbb{R}) = \{1, [\mathbf{H}]\}$이고 $[\mathbf{H}] \ne 1$, $[\mathbf{H}]^2 = 1$이다. 따라서 $\operatorname{Br}(\mathbb{R})$은 실수의 곱셈의 군 $\{1, -1\}$과 [[group-isomorphism|동형]]이다.
   - (ii) $A$가 $\mathbb{R}$ 위의 중심 단순 대수이고 $d = \deg A$이면, $A$는 $M_{d \times d}(\mathbb{R})$과 동형이거나, $d$가 짝수이고 $m = d/2$에 대하여 $M_{m \times m}(\mathbf{H})$와 동형이다. 둘 다인 경우는 없다. $\deg$는 [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 것이다.
   - (iii) $m$, $n$이 자연수이면 $\mathbb{R}$-대수로서
     $$
     \begin{aligned}
     &M_{m \times m}(\mathbf{H}) \otimes_{\mathbb{R}} M_{n \times n}(\mathbf{H}) \\
     &\quad \cong M_{4mn \times 4mn}(\mathbb{R})
     \end{aligned}
     $$
     이다. 특히 $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H} \cong M_{4 \times 4}(\mathbb{R})$이다.
   - (iv) $\eta : \mathbb{R} \to \mathbb{C}$가 실수를 복소수로 읽는 함수이면 [[base-change-and-splitting|스칼라 확대와 브라우어 군]]의 준동형 $\operatorname{Br}(\eta)$는 모든 원소를 $1$로 보낸다.
:::

:::english
1. If $k$ is algebraically closed, then $\operatorname{Br}(k) = \{1\}$; in particular $\operatorname{Br}(\mathbb{C}) = \{1\}$.
2. If $k$ is a finite field, then $\operatorname{Br}(k) = \{1\}$, so every central simple algebra over $k$ is a matrix algebra over $k$.
3. $\operatorname{Br}(\mathbb{R}) = \{1, [\mathbf{H}]\}$ is a group with two elements, where $\mathbf{H}$ is the algebra of quaternions. A central simple algebra over $\mathbb{R}$ is isomorphic to exactly one of $M_d(\mathbb{R})$ and, when $d = 2m$ is even, $M_m(\mathbf{H})$, where $d$ is its degree. Moreover $M_m(\mathbf{H}) \otimes_{\mathbb{R}} M_n(\mathbf{H}) \cong M_{4mn}(\mathbb{R})$, and $\operatorname{Br}(\mathbb{R}) \to \operatorname{Br}(\mathbb{C})$ is trivial.
:::

## 직관

브라우어 군의 원소는 중심 나눗셈대수를 동형을 빼고 하나씩 세는 것과 같습니다. 그러므로 브라우어 군을 구하는 것은 $k$ 위의 중심 나눗셈대수를 모두 찾는 것입니다. 앞에서 증명한 나눗셈환의 정리들이 바로 세 가지 체에서 그 답을 줍니다.

대수적으로 닫힌 체에서는 더 큰 유한차원 나눗셈대수가 없습니다. 유한체에서는 유한한 나눗셈환이 모두 가환이므로 중심이 $k$인 것은 $k$뿐입니다. 실수체에서는 프로베니우스의 정리가 $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$를 주는데, $\mathbb{C}$는 중심이 $\mathbb{C}$이므로 빠지고 둘이 남습니다.

브라우어 군이 자명하다는 것은 그 체 위의 대수가 모두 자명하다는 뜻이 아닙니다. 중심이 $k$보다 큰 단순 대수는 여전히 있습니다. 유한체에도 더 큰 유한체가 있고, 그것은 자신의 브라우어 군에서 셉니다.

## 증명

:::idea
브라우어 군의 원소마다 중심 나눗셈대수가 하나씩 있으므로, 체마다 중심 나눗셈대수를 모두 찾는다.
:::

:::hint
유한체 $k$ 위의 유한차원 나눗셈대수의 원소는 몇 개인가?
:::

:::hint
$\mathbf{H}$에서 곱의 순서를 뒤집는 전단사인 $\mathbb{R}$-선형사상은 무엇인가?
:::

:::proof
**1의 증명.** [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (5)에 의해 $k$ 위의 모든 중심 단순 대수는 $M_{d \times d}(k)$ 꼴과 동형이고, [[brauer-group|브라우어 군]]의 (4)의 (i)에 의해 그 류는 $1$이다. [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)에 의해 $\mathbb{C}$는 대수적으로 닫혀 있다.

**2의 증명.** $D$가 $k$ 위의 중심 나눗셈대수라 하자. $D$는 $k$ 위에서 유한차원이고 $k$가 유한집합이므로 $D$도 유한집합이다. [[wedderburn-little-theorem|웨더번의 작은 정리]]의 (1)에 의해 $D$는 체이므로 $D = Z(D) = k$이다. 브라우어 군의 (4)의 (iii)에 의해 $\operatorname{Br}(k) = \{1\}$이고, (4)의 (i)에서 마지막 문장이 나온다.

**3의 증명.** (i) $D$가 $\mathbb{R}$ 위의 중심 나눗셈대수라 하자. [[frobenius-theorem-on-real-division-algebras|실수 위의 나눗셈대수에 관한 프로베니우스 정리]]의 (2)에 의해 $D$는 $\mathbb{R}$, $\mathbb{C}$, $\mathbf{H}$ 가운데 하나와 $\mathbb{R}$-대수로서 동형이다. $\mathbb{C}$는 가환환이고 $2$차원이므로 $Z(\mathbb{C}) = \mathbb{C} \ne \mathbb{R}$이고, [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (1)의 (iv)에 의해 $D \cong \mathbb{C}$일 수 없다. $\mathbb{R}$과 $\mathbf{H}$는 [[central-simple-algebra|중심 단순 대수]]의 (2)의 (ii)에 의해 중심 나눗셈대수이고 차원이 $1$과 $4$이므로 동형이 아니다. 브라우어 군의 (4)의 (iii)에 의해 $\operatorname{Br}(\mathbb{R}) = \{1, [\mathbf{H}]\}$이고 $[\mathbf{H}] \ne 1$이다.

$q \in \mathbf{H}$를 켤레 $q^*$로 보내는 함수를 $\theta$라 하자. [[quaternion|사원수]]의 (5)에 의해 $q = t\mathbf{1} + \widehat{v}$이면 $q^* = t\mathbf{1} - \widehat{v}$이므로 $\theta$는 $\mathbb{R}$-선형이고 $\theta(\theta(q)) = q$이며 $\theta(\mathbf{1}) = \mathbf{1}$이다. 또 $(pq)^* = q^*p^*$이다. 환의 중심과 중심화, 반대환의 (3)의 (iv)에 의해 $\theta$는 $\mathbb{R}$-대수의 동형사상 $\mathbf{H}^{\mathrm{op}} \to \mathbf{H}$이다. 브라우어 군의 (5)에 의해 $[\mathbf{H}]^2 = 1$이다. $1$을 $1$로, $[\mathbf{H}]$를 $-1$로 보내는 함수는 군의 동형사상이다.

(ii) (i)과 브라우어 군의 (4)의 (iii)에 의해 $A \cong M_{m \times m}(\mathbb{R})$이거나 $A \cong M_{m \times m}(\mathbf{H})$인 자연수 $m$이 있다. $\deg \mathbf{H} = 2$이므로 유한 확대에서의 분해와 차수의 (2)의 (i)에 의해 앞의 경우 $m = d$이고 뒤의 경우 $2m = d$이다. 두 경우의 류가 $1$과 $[\mathbf{H}]$로 다르므로 둘 다일 수는 없다.

(iii) 왼쪽의 류는 $[\mathbf{H}][\mathbf{H}] = 1$이고 차원은 $4m^2 \cdot 4n^2 = (4mn)^2$이다. 브라우어 군의 (4)의 (ii)에 의해 $M_{4mn \times 4mn}(\mathbb{R})$과 동형이다.

(iv) (1)에 의해 $\operatorname{Br}(\mathbb{C}) = \{1\}$이다.
:::

## 예시와 반례

:::example[실수 위의 차원이 $16$인 중심 단순 대수]
차수가 $4$이므로 (3)의 (ii)에 의해 $M_{4 \times 4}(\mathbb{R})$과 $M_{2 \times 2}(\mathbf{H})$ 둘뿐입니다. $M_{2 \times 2}(\mathbb{R}) \otimes_{\mathbb{R}} \mathbf{H}$는 류가 $[\mathbf{H}]$이므로 뒤의 것이고, $\mathbf{H} \otimes_{\mathbb{R}} \mathbf{H}$는 류가 $1$이므로 앞의 것입니다. 차원이 $9$이면 차수가 홀수이므로 $M_{3 \times 3}(\mathbb{R})$ 하나뿐입니다.
:::

:::example[원소가 $16$개인 대수]
$k = \mathbb{Z}_2$라 합시다. (2)에 의해 $k$ 위의 $4$차원 중심 단순 대수는 $M_{2 \times 2}(\mathbb{Z}_2)$뿐입니다. 그래서 $\mathbb{Z}_2$ 위에는 실수 위의 $\mathbf{H}$처럼 $4$차원이고 중심이 바탕 체뿐인 나눗셈대수가 없습니다.
:::

:::counterexample[자명한 브라우어 군과 행렬대수가 아닌 단순 대수]
$\operatorname{Br}(\mathbb{Z}_2) = \{1\}$이지만 원소가 $4$개인 체는 $\mathbb{Z}_2$ 위의 $2$차원 단순 대수이고, $\mathbb{Z}_2$ 위의 행렬대수가 아닙니다. 중심이 $\mathbb{Z}_2$보다 크기 때문에 $\operatorname{Br}(\mathbb{Z}_2)$에서 세지 않습니다. 중심을 가리지 않은 유한 단순환의 목록은 [[finite-and-real-semisimple-algebras|유한 반단순환과 실 반단순 대수]]에 있습니다.
:::

## 확인 질문

:::check[$\mathbb{R}$ 위의 중심 단순 대수 $A$와 $B$에서 $A$, $B$, $A \otimes_{\mathbb{R}} B$ 가운데 류가 $1$인 것이 정확히 둘일 수 있는가?]
없습니다. $[A \otimes_{\mathbb{R}} B] = [A][B]$이므로 세 류 가운데 둘이 $1$이면 나머지도 $1$입니다. 류가 $1$인 것은 하나이거나 셋입니다. 셋 다 $[\mathbf{H}]$일 수도 없습니다.
:::

:::check[$M_{3 \times 3}(\mathbf{H}) \otimes_{\mathbb{R}} M_{2 \times 2}(\mathbb{R})$은 무엇과 동형인가?]
류는 $[\mathbf{H}]$이고 차수는 $6 \cdot 2 = 12$이므로 (3)의 (ii)에 의해 $M_{6 \times 6}(\mathbf{H})$와 동형입니다. 차원은 $36 \cdot 4 = 144 = 12^2$입니다.
:::
