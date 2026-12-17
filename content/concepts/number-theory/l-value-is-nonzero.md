---
title: 주 지표가 아닌 모든 지표에서 L(1, χ) ≠ 0
title_en: L(1, χ) ≠ 0 for Every Non-principal Character
aliases: ["L(1, χ) 는 0 이 아니다", "모든 비주 지표의 L(1, χ) ≠ 0", "nonvanishing of L(1, chi)", "L(1, chi) is nonzero for every non-principal character"]
kind: theorem
field: number-theory
msc: ["11M20", "11N13"]
level: undergrad
summary: 법 q 의 주 지표가 아닌 모든 디리클레 지표 χ 에서 L(1, χ) ≠ 0 이다. 실수값이 아닌 지표는 5단원에서, 실수값 지표는 6단원에서 보였으므로 두 경우를 합치면 된다. 그래서 L(1, χ) = 0 인 지표의 집합 Z_q 는 공집합이고, 4단원에서 L(1, χ) ≠ 0 을 가정해 얻은 지표를 곱한 뫼비우스 합과 폰 망골트 합의 어림이 주 지표가 아닌 모든 지표에서 가정 없이 성립한다.
requires: [euler-phi-function, natural-logarithm, laws-of-logarithm, modulus-of-complex-number, dirichlet-character, real-dirichlet-characters, dirichlet-l-value-at-one, twisted-mobius-sum, von-mangoldt-sum-for-principal-character, von-mangoldt-sum-when-l-value-is-nonzero, vanishing-l-values-at-most-one, nonvanishing-for-nonreal-characters, nonvanishing-for-real-characters, nonvanishing-for-nonreal-characters-examples]
proof: full
sources:
  - ref: metamath-set-mm
    loc: "set.mm:415302, dchrisumn0; set.mm:415351, dchrmusum; set.mm:415365, dchrvmasum"
    checked: original
    note: "출처의 dchrisumn0(415302)은 주 지표가 아닌 디리클레 지표 X 에서 Σ_{n∈ℕ} X(n)/n 의 합 T 가 0 이 아니라는 정리이고, 주석은 이것이 dchrmusum2 와 dchrvmasumif 의 조건을 없애는 핵심 결과라 적으며 Shapiro 의 책의 Lemma 9.4.4 라 적는다. dchrmusum(415351, 주석 Equation 9.4.16)은 주 지표가 아닌 X 에서 X(n)μ(n)/n 의 x 까지의 합이, dchrvmasum(415365, 주석 Equation 9.4.8)은 X(n)Λ(n)/n 의 x 까지의 합이 O(1) 이라는 정리이다. Shapiro 의 번호는 set.mm 의 주석이 적는 것이고 확인하지 않았다. 이 항목의 (1)이 dchrisumn0 에, (2)와 (3)이 dchrmusum 과 dchrvmasum 에 해당한다. 출처는 O(1) 로만 진술하고, (2), (3)의 상수는 이 사이트가 4단원에서 정한 것이다."
  - ref: avigad-morris-dirichlet-character
    loc: "3.4절 Contemporary proofs of Dirichlet's theorem, main.tex:357–365 (p.19)"
    checked: original
    note: "출처(main.tex:363, p.19)는 주 지표가 아닌 모든 지표 χ 에서 L(s, χ) 가 s → 1 일 때 'a finite nonzero limit' 을 갖는다는 것을 보이는 것이 'The real work' 라고 적는다. 이 항목의 (1)은 그 결론을 s = 1 의 값 L(1, χ) 에 대해 진술한 것이다. 예시 '법 7 에서 두 갈래가 함께 쓰인다' 의 두 갈래는 출처가 주 지표가 아닌 지표를 나누는 둘째 부류(실수값만 갖는 것)와 셋째 부류(실수가 아닌 값을 하나라도 갖는 것)이고(main.tex:357–361), 출처는 셋째 부류는 어렵지 않고 둘째 부류는 'much harder' 라고 적는다(main.tex:365)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 구간 (M, M^2] 의 어림과 무한집합 논법을 따라가 보고 q = 4 의 최대 차와 C(1) 을 다시 계산, set.mm dchrisumn0 주석을 원문으로"
updated: 2026-12-17
---

:::statement
$q$는 자연수이다. $\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]], $L(1, \chi)$는 [[dirichlet-l-value-at-one|L(1, χ)]], 집합 $Z_q$는 [[vanishing-l-values-at-most-one|L(1, χ) = 0 인 지표는 많아야 하나]], $M_\chi$는 [[twisted-mobius-sum|지표를 곱한 뫼비우스 합]], $S_\chi$는 [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 것이고, $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 복소수의 절댓값은 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다.

다음이 성립한다. 아래에서 $\chi \in \mathfrak{X}_q$이고 $\chi \ne \chi_0$이며, $x$는 $x \ge 1$인 실수이다.

1. ($0$이 아니다) $L(1, \chi) \ne 0$이다. 따라서 $Z_q$는 공집합이다.
2. (뫼비우스 합)
   $$
   \bigl|M_\chi(x)\bigr| \le \frac{1 + \varphi(q)}{|L(1, \chi)|}
   $$
   이다.
3. (폰 망골트 합)
   $$
   \begin{aligned}
   \bigl|S_\chi(x)\bigr| &\le \frac{2\varphi(q)\bigl(1 + \varphi(q)\bigr)}{|L(1, \chi)|} \\
   &\quad + 4\varphi(q)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $q$ be a natural number, $\chi \in \mathfrak{X}_q$ with $\chi \ne \chi_0$, and $x \ge 1$ real.

1. (Nonvanishing) $L(1, \chi) \ne 0$. Hence $Z_q$ is empty.
2. (Möbius sum) $|M_\chi(x)| \le (1 + \varphi(q))/|L(1, \chi)|$.
3. (Von Mangoldt sum) $|S_\chi(x)| \le 2\varphi(q)(1 + \varphi(q))/|L(1, \chi)| + 4\varphi(q)$.
:::

## 직관

주 지표가 아닌 지표는 실수값이거나 실수값이 아닙니다. 실수값이 아닌 지표는 그 켤레와 다르므로, $L(1, \chi) = 0$인 지표가 많아야 하나라는 5단원의 사실에서 $L(1, \chi) \ne 0$이 나왔습니다. 실수값 지표는 켤레가 자기 자신이라 그 논법이 통하지 않았고, 6단원이 약수 합의 두 어림으로 따로 보였습니다. 두 결과를 합치면 모든 경우가 덮입니다.

4단원의 두 어림은 $L(1, \chi) \ne 0$을 가정으로 두었습니다. 이제 그 가정이 늘 채워지므로, 7단원이 가정 없이 인용할 수 있게 여기에 다시 적어 둡니다.

## 증명

:::proof
**1의 증명.** [[real-dirichlet-characters|실수값 디리클레 지표]]의 정의에 의해 $\chi$는 실수값 디리클레 지표이거나 실수값이 아닌 디리클레 지표이다. 실수값 디리클레 지표이면, $\chi \ne \chi_0$이므로 [[nonvanishing-for-real-characters|실 지표의 L(1, χ) 는 0 이 아니다]]의 (2)에 의해 $L(1, \chi) \ne 0$이다. 실수값이 아닌 디리클레 지표이면 [[nonvanishing-for-nonreal-characters|실수값이 아닌 지표의 L(1, χ) ≠ 0]]의 (1)에 의해 $L(1, \chi) \ne 0$이다. 따라서 $Z_q$의 정의의 조건을 만족하는 $\chi$가 없으므로 $Z_q$는 공집합이다.

**2의 증명.** (1)에 의해 $L(1, \chi) \ne 0$이므로 지표를 곱한 뫼비우스 합의 (3)의 가정이 채워지고, 그 결론이 (2)이다.

**3의 증명.** (1)에 의해 [[von-mangoldt-sum-when-l-value-is-nonzero|L(1, χ) ≠ 0 일 때의 폰 망골트 합]]의 (4)의 가정이 채워지고, 그 결론이 (3)이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 7 에서 두 갈래가 함께 쓰인다]
[[nonvanishing-for-nonreal-characters-examples|실수값이 아닌 지표의 L(1, χ) 의 예]]가 구한 법 $7$의 지표 여섯 가운데 주 지표가 아닌 것은 다섯이고, 그 가운데 실수값 지표는 하나, 실수값이 아닌 지표는 넷입니다. 증명의 (1)에서 앞의 하나는 6단원의 정리가, 뒤의 넷은 5단원의 정리가 맡습니다.
:::

:::counterexample[주 지표의 폰 망골트 합은 유계가 아니다]
주 지표 $\chi_0$에서는 $L(1, \chi_0)$가 정의되지 않으므로 (2), (3)의 오른쪽도 정의되지 않습니다. 같은 꼴의 어림을 바랄 수도 없습니다. [[von-mangoldt-sum-for-principal-character|주 지표의 폰 망골트 합]]의 (3)의 (i)에 의해 $\operatorname{Re} S_{\chi_0}(x) \ge \ln x - 2 - \ln q$이고 $|S_{\chi_0}(x)| \ge \operatorname{Re} S_{\chi_0}(x)$입니다. [[laws-of-logarithm|로그의 법칙]]의 (5)에 의해 $\ln x$는 위로 유계가 아니므로, $S_{\chi_0}(x)$의 크기는 $x$와 상관없는 어떤 상수로도 누를 수 없습니다. 7단원은 이 차이를 써서 한 잉여류의 소수를 셉니다.
:::

## 확인 질문

:::check[(1)의 증명에서 5단원의 정리 하나만으로 끝나지 않는 까닭은 무엇입니까?]
5단원은 $Z_q$의 원소가 많아야 하나라는 것만 보입니다. 실수값이 아닌 지표는 켤레와 함께 $Z_q$에 들어가야 하므로 원소가 둘이 되어 제외되지만, 실수값 지표 하나가 $Z_q$의 유일한 원소일 가능성은 5단원만으로는 남습니다. 그것을 없애는 것이 6단원입니다.
:::
